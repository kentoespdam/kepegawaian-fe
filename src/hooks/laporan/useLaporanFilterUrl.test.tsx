/** @vitest-environment jsdom */
import { act, renderHook } from "@testing-library/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { afterEach, describe, expect, it, vi } from "vitest";
import { parseKontrakFilter, useKontrakFilterUrl } from "./useKontrakFilterUrl";
import { isValidIsoDate, parseMutasiFilters, useMutasiFilterUrl } from "./useMutasiFilterUrl";
import { parseSoMaxLevel, useSoMaxLevelUrl } from "./useSoMaxLevelUrl";

vi.mock("next/navigation", () => ({
	usePathname: vi.fn(),
	useRouter: vi.fn(),
	useSearchParams: vi.fn(),
}));

function setUrl(pathname: string, search = "") {
	const replace = vi.fn();
	vi.mocked(usePathname).mockReturnValue(pathname);
	vi.mocked(useRouter).mockReturnValue({ replace } as unknown as ReturnType<typeof useRouter>);
	vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams(search) as ReturnType<typeof useSearchParams>);
	return replace;
}

afterEach(() => {
	vi.clearAllMocks();
});

describe("parseKontrakFilter", () => {
	it("accepts the six known filters and falls back to AKTIF", () => {
		for (const value of ["AKTIF", "THIS_MONTH", "GTE_1_MONTH", "GTE_2_MONTH", "GTE_3_MONTH", "ENDED"]) {
			expect(parseKontrakFilter(value)).toBe(value);
		}
		expect(parseKontrakFilter(null)).toBe("AKTIF");
		expect(parseKontrakFilter("INVALID")).toBe("AKTIF");
	});
});

describe("parseSoMaxLevel", () => {
	it("accepts only 2, 5, 6, and 7 and falls back to 6", () => {
		for (const value of ["2", "5", "6", "7"]) {
			expect(parseSoMaxLevel(value)).toBe(Number(value));
		}
		expect(parseSoMaxLevel(null)).toBe(6);
		expect(parseSoMaxLevel("3")).toBe(6);
		expect(parseSoMaxLevel("abc")).toBe(6);
	});
});

describe("parseMutasiFilters", () => {
	const now = new Date(2026, 11, 15);

	it("validates real ISO dates", () => {
		expect(isValidIsoDate("2026-02-28")).toBe(true);
		expect(isValidIsoDate("2024-02-29")).toBe(true);
		expect(isValidIsoDate("2026-02-30")).toBe(false);
		expect(isValidIsoDate("2026-2-1")).toBe(false);
		expect(isValidIsoDate(null)).toBe(false);
	});

	it("uses the default range for missing, invalid, or reversed pairs", () => {
		for (const search of [
			"",
			"fromDate=2026-02-01",
			"toDate=2026-03-31",
			"fromDate=2026-02-30&toDate=2026-03-31",
			"fromDate=2026-03-01&toDate=2026-02-01",
		]) {
			expect(parseMutasiFilters(new URLSearchParams(search), now)).toEqual({
				fromDate: "2026-01-01",
				toDate: "2026-12-15",
				jenisMutasi: "",
			});
		}
	});

	it("keeps a valid date pair and jenisMutasi from the URL", () => {
		expect(
			parseMutasiFilters(new URLSearchParams("fromDate=2026-02-01&toDate=2026-02-01&jenisMutasi=MUTASI_LOKER"), now),
		).toEqual({
			fromDate: "2026-02-01",
			toDate: "2026-02-01",
			jenisMutasi: "MUTASI_LOKER",
		});
	});
});

describe("URL filter hooks", () => {
	it("updates kontrak and so filters with replacement history", () => {
		const kontrakReplace = setUrl("/laporan/kontrak", "foo=1&filter=AKTIF");
		const kontrak = renderHook(() => useKontrakFilterUrl());
		expect(kontrak.result.current.filter).toBe("AKTIF");
		act(() => kontrak.result.current.setFilter("ENDED"));
		expect(kontrakReplace).toHaveBeenCalledWith("/laporan/kontrak?foo=1&filter=ENDED", { scroll: false });
		kontrak.unmount();

		const soReplace = setUrl("/laporan/so", "foo=1&maxLevel=6");
		const so = renderHook(() => useSoMaxLevelUrl());
		expect(so.result.current.maxLevel).toBe(6);
		act(() => so.result.current.setMaxLevel(7));
		expect(soReplace).toHaveBeenCalledWith("/laporan/so?foo=1&maxLevel=7", { scroll: false });
	});

	it("updates mutasi filters, preserves other params, and deletes empty jenisMutasi", () => {
		const replace = setUrl("/laporan/mutasi", "foo=1");
		const { result } = renderHook(() => useMutasiFilterUrl());

		act(() =>
			result.current.applyFilters({
				fromDate: "2026-02-01",
				toDate: "2026-02-28",
				jenisMutasi: "MUTASI_JABATAN",
			}),
		);
		expect(replace).toHaveBeenLastCalledWith(
			"/laporan/mutasi?foo=1&fromDate=2026-02-01&toDate=2026-02-28&jenisMutasi=MUTASI_JABATAN",
			{ scroll: false },
		);

		act(() =>
			result.current.applyFilters({
				fromDate: "2026-02-01",
				toDate: "2026-03-31",
				jenisMutasi: "",
			}),
		);
		expect(replace).toHaveBeenLastCalledWith("/laporan/mutasi?foo=1&fromDate=2026-02-01&toDate=2026-03-31", {
			scroll: false,
		});
	});
});
