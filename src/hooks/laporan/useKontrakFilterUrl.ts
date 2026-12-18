"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { KontrakFilter } from "@/hooks/laporan/useLaporanKontrak";

export const KONTRAK_FILTER_VALUES: readonly KontrakFilter[] = [
	"AKTIF",
	"THIS_MONTH",
	"GTE_1_MONTH",
	"GTE_2_MONTH",
	"GTE_3_MONTH",
	"ENDED",
];

export function parseKontrakFilter(value: string | null): KontrakFilter {
	return KONTRAK_FILTER_VALUES.some((item) => item === value) ? (value as KontrakFilter) : "AKTIF";
}

export function useKontrakFilterUrl() {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const filter = parseKontrakFilter(searchParams.get("filter"));

	function setFilter(value: KontrakFilter) {
		const params = new URLSearchParams(searchParams.toString());
		params.set("filter", value);
		router.replace(`${pathname}?${params.toString()}`, { scroll: false });
	}

	return { filter, setFilter };
}
