"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { type LaporanKenaikanBerkalaParams, laporanKeys } from "@/hooks/keys/laporan-keys";
import { handle } from "@/lib/api/client";
import type { KenaikanBerkalaResponse } from "@/types/laporan/kepegawaian";

export function useLaporanKenaikanBerkala(params: LaporanKenaikanBerkalaParams) {
	return useQuery({
		queryKey: laporanKeys.kenaikanBerkala(params),
		queryFn: async () => {
			const searchParams = new URLSearchParams({
				filter: params.filter,
				jenisSk: params.jenisSk,
			});
			const response = await fetch(`/api/proxy/laporan/kepegawaian/kenaikan_berkala?${searchParams}`);
			return handle<KenaikanBerkalaResponse[]>(response);
		},
		placeholderData: keepPreviousData,
		staleTime: 30_000,
	});
}
