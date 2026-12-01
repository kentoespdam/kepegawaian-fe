"use client";

import { useQuery } from "@tanstack/react-query";
import { laporanKeys } from "@/hooks/keys/laporan-keys";
import { handle } from "@/lib/api/client";
import type { LtaResponse } from "@/types/laporan/kepegawaian";

export type LtaFilter = "BULAN_INI" | "GTE_1" | "GTE_2";

export function useLaporanLta(filter: LtaFilter) {
	return useQuery({
		queryKey: laporanKeys.lta(filter),
		queryFn: async () => {
			const params = new URLSearchParams({ filter });
			const response = await fetch(`/api/proxy/laporan/kepegawaian/lepas_tanggungan_anak?${params}`);
			return handle<LtaResponse[]>(response);
		},
		staleTime: 30_000,
	});
}
