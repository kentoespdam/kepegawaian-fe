"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { laporanKeys } from "@/hooks/keys/laporan-keys";
import { handle } from "@/lib/api/client";
import type { KontrakResponse } from "@/types/laporan/kepegawaian";

export type KontrakFilter = "AKTIF" | "THIS_MONTH" | "GTE_1_MONTH" | "GTE_2_MONTH" | "GTE_3_MONTH" | "ENDED";

export function useLaporanKontrak(filter: KontrakFilter) {
	return useQuery({
		queryKey: laporanKeys.kontrak(filter),
		queryFn: async () => {
			const params = new URLSearchParams({ filter });
			const response = await fetch(`/api/proxy/laporan/kepegawaian/kontrak?${params}`);
			return handle<KontrakResponse[]>(response);
		},
		placeholderData: keepPreviousData,
		staleTime: 30_000,
	});
}
