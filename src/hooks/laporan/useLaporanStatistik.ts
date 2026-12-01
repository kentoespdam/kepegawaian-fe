"use client";

import { useQuery } from "@tanstack/react-query";
import { laporanKeys } from "@/hooks/keys/laporan-keys";
import {
	getLaporanStatistik,
	type StatistikDataMap,
	type StatistikFetchParams,
	type StatistikOption,
} from "@/lib/api/laporan/statistik";

export function useLaporanStatistik<K extends StatistikOption>(option: K, params?: StatistikFetchParams) {
	const isPeriodValid =
		option !== "pendidikan2" ||
		(typeof params?.tahun === "number" &&
			params.tahun > 0 &&
			typeof params?.bulan === "number" &&
			params.bulan >= 1 &&
			params.bulan <= 12);

	return useQuery<StatistikDataMap[K]>({
		queryKey: laporanKeys.statistik(option, params),
		queryFn: () => getLaporanStatistik(option, params),
		enabled: isPeriodValid,
	});
}
