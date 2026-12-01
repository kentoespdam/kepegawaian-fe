"use client";

import { useQuery } from "@tanstack/react-query";
import { laporanKeys } from "@/hooks/keys/laporan-keys";
import { handle } from "@/lib/api/client";
import type { MutasiResponse } from "@/types/laporan/kepegawaian";

export interface LaporanMutasiParams {
	fromDate: string;
	toDate: string;
	jenisMutasi?: string;
}

export function useLaporanMutasi(params: LaporanMutasiParams) {
	return useQuery({
		queryKey: laporanKeys.mutasi(params),
		queryFn: async () => {
			const jenis = params.jenisMutasi ? `?jenis_mutasi=${encodeURIComponent(params.jenisMutasi)}` : "";
			const res = await fetch(`/api/proxy/laporan/kepegawaian/mutasi/${params.fromDate}/${params.toDate}${jenis}`);
			return handle<MutasiResponse[]>(res);
		},
		staleTime: 30_000,
	});
}
