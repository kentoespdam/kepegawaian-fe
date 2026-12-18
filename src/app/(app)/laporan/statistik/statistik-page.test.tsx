/** @vitest-environment jsdom */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useLaporanStatistik } from "@/hooks/laporan/useLaporanStatistik";
import { StatistikPageClient } from "./statistik-page-client";

vi.mock("@/hooks/laporan/useLaporanStatistik", () => ({
	useLaporanStatistik: vi.fn(),
}));

vi.mock("next/navigation", () => ({
	usePathname: vi.fn(),
	useRouter: vi.fn(),
	useSearchParams: vi.fn(),
}));

function mockStatistik(overrides: Partial<ReturnType<typeof useLaporanStatistik>> = {}) {
	vi.mocked(useLaporanStatistik).mockReturnValue({
		data: undefined,
		isLoading: false,
		isError: false,
		error: null,
		refetch: vi.fn(),
		...overrides,
	} as unknown as ReturnType<typeof useLaporanStatistik>);
}

function setUrl(search = "") {
	const replace = vi.fn();
	vi.mocked(usePathname).mockReturnValue("/laporan/statistik");
	vi.mocked(useRouter).mockReturnValue({ replace } as unknown as ReturnType<typeof useRouter>);
	vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams(search) as ReturnType<typeof useSearchParams>);
	return replace;
}

beforeEach(() => {
	vi.mocked(useLaporanStatistik).mockClear();
	setUrl();
	mockStatistik();
});

afterEach(() => {
	cleanup();
});

describe("StatistikPageClient", () => {
	it("shows a loading panel with an announcement", () => {
		mockStatistik({ isLoading: true });
		render(<StatistikPageClient />);

		expect(screen.getByText("Memuat data statistik pegawai...")).toBeInTheDocument();
		expect(screen.getByText("Memuat data statistik pegawai...").closest("output")).toHaveAttribute("aria-busy", "true");
	});

	it("shows an alert with a retry button that calls refetch", () => {
		const refetch = vi.fn();
		mockStatistik({ isError: true, error: new Error("boom"), refetch });
		render(<StatistikPageClient />);

		expect(screen.getByRole("alert")).toHaveTextContent("Gagal memuat data statistik: boom");
		fireEvent.click(screen.getByRole("button", { name: "Coba lagi" }));
		expect(refetch).toHaveBeenCalledOnce();
	});

	it("shows an empty state instead of rendering nothing when data is missing", () => {
		mockStatistik({ data: undefined });
		render(<StatistikPageClient />);

		expect(screen.getByText("Data statistik pegawai tidak tersedia untuk pilihan ini.")).toBeInTheDocument();
	});

	it("renders the education cross-tab view with the export label and URL filters", () => {
		setUrl("option=pendidikan2&tahun=2026&bulan=3");
		mockStatistik({ data: [] });
		render(<StatistikPageClient />);

		expect(useLaporanStatistik).toHaveBeenLastCalledWith("pendidikan2", { tahun: 2026, bulan: 3 });
		expect(screen.getByRole("button", { name: "Simpan ke Excel" })).toBeInTheDocument();
		expect(screen.getByText("Tabel Silang Statistik Pendidikan")).toBeInTheDocument();
	});
});
