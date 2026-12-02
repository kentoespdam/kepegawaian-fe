"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { laporanKeys } from "@/hooks/keys/laporan-keys";
import { handle } from "@/lib/api/client";
import type { DaftarPensiunResponse } from "@/types/laporan/kepegawaian";

export type DaftarPensiunFilter = "BULAN_INI" | "GTE_1" | "GTE_2";

export function useLaporanDaftarPensiun(filter: DaftarPensiunFilter) {
	return useQuery({
		queryKey: laporanKeys.daftarPensiun(filter),
		queryFn: async () => {
			const params = new URLSearchParams({ filter });
			const response = await fetch(`/api/proxy/laporan/kepegawaian/daftar_pensiun?${params}`);
			return handle<DaftarPensiunResponse[]>(response);
		},
		placeholderData: keepPreviousData,
		staleTime: 30_000,
	});
}
