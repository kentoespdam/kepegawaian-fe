"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export interface MutasiFilterValues {
	fromDate: string;
	toDate: string;
	jenisMutasi: string;
}

function formatLocalDate(date: Date): string {
	const year = date.getFullYear();
	const month = String(date.getMonth() + 1).padStart(2, "0");
	const day = String(date.getDate()).padStart(2, "0");
	return `${year}-${month}-${day}`;
}

export function isValidIsoDate(value: string | null): value is string {
	if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
	const [year, month, day] = value.split("-").map(Number);
	const date = new Date(Date.UTC(year, month - 1, day));
	return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

export function defaultMutasiDateRange(now = new Date()) {
	const today = formatLocalDate(now);
	return { fromDate: `${today.slice(0, 4)}-01-01`, toDate: today };
}

export function parseMutasiFilters(searchParams: URLSearchParams, now = new Date()): MutasiFilterValues {
	const rawFrom = searchParams.get("fromDate");
	const rawTo = searchParams.get("toDate");
	const jenisMutasi = searchParams.get("jenisMutasi") ?? "";

	if (isValidIsoDate(rawFrom) && isValidIsoDate(rawTo) && rawFrom <= rawTo) {
		return { fromDate: rawFrom, toDate: rawTo, jenisMutasi };
	}

	return { ...defaultMutasiDateRange(now), jenisMutasi };
}

export function useMutasiFilterUrl() {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const filters = parseMutasiFilters(searchParams);
	const stateKey = `${filters.fromDate}|${filters.toDate}|${filters.jenisMutasi}`;

	function applyFilters(next: MutasiFilterValues) {
		const params = new URLSearchParams(searchParams.toString());
		params.set("fromDate", next.fromDate);
		params.set("toDate", next.toDate);
		if (next.jenisMutasi) {
			params.set("jenisMutasi", next.jenisMutasi);
		} else {
			params.delete("jenisMutasi");
		}
		router.replace(`${pathname}?${params.toString()}`, { scroll: false });
	}

	return { filters, stateKey, applyFilters };
}
