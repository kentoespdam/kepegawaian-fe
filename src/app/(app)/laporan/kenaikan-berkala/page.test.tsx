/** @vitest-environment jsdom */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useLaporanKenaikanBerkala } from "@/hooks/laporan/useLaporanKenaikanBerkala";
import { KenaikanBerkalaPageClient } from "./page-client";

vi.mock("@/hooks/laporan/useLaporanKenaikanBerkala", () => ({
	useLaporanKenaikanBerkala: vi.fn(),
}));

vi.mock("next/navigation", () => ({
	usePathname: vi.fn(),
	useRouter: vi.fn(),
	useSearchParams: vi.fn(),
}));

function mockQuery(overrides: Partial<ReturnType<typeof useLaporanKenaikanBerkala>> = {}) {
	vi.mocked(useLaporanKenaikanBerkala).mockReturnValue({
		data: [
			{
				id: 1,
				nipam: "771100531",
				nama: "Budi Santoso",
				namaJabatan: "Kepala Sub Bagian",
				tmtJabatan: "2022-03-01",
				pangkat: "Penata Muda",
				golongan: "III/a",
				tmtGolongan: "2023-04-01",
				mkgTahun: 0,
				mkgBulan: 6,
				tmtKerja: "2015-01-15",
				mkTahun: 11,
				mkBulan: 11,
				pendidikanTerakhir: "S1 Ekonomi",
				tempatLahir: "Banyumas",
				tanggalLahir: "1990-05-10",
			},
		],
		isPending: false,
		isError: false,
		isFetching: false,
		isPlaceholderData: false,
		refetch: vi.fn(),
		...overrides,
	} as unknown as ReturnType<typeof useLaporanKenaikanBerkala>);
}

afterEach(() => {
	cleanup();
	vi.useRealTimers();
});

describe("KenaikanBerkalaPageClient", () => {
	it("shows report rows, exports active params, and updates URL params on filter change", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date("2026-12-15T10:00:00Z"));
		mockQuery();
		const replace = vi.fn();
		vi.mocked(usePathname).mockReturnValue("/laporan/kenaikan-berkala");
		vi.mocked(useRouter).mockReturnValue({ replace } as unknown as ReturnType<typeof useRouter>);
		vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams() as ReturnType<typeof useSearchParams>);

		render(<KenaikanBerkalaPageClient />);

		expect(screen.getByRole("heading", { name: "Daftar Kenaikan Gaji/Pangkat Berkala" })).toBeInTheDocument();
		expect(screen.getByText("BULAN: DESEMBER 2026")).toBeInTheDocument();
		expect(screen.getByText("Budi Santoso")).toBeInTheDocument();
		expect(screen.getByText("771100531")).toBeInTheDocument();
		expect(screen.getByText("Banyumas, 10 Mei 1990")).toBeInTheDocument();
		expect(screen.getByText("0")).toBeInTheDocument();
		expect(screen.getByRole("link", { name: "Simpan Ke Excel" })).toHaveAttribute(
			"href",
			"/api/proxy/laporan/kepegawaian/kenaikan_berkala/excel?filter=BULAN_INI&jenisSk=SK_KENAIKAN_GAJI_BERKALA",
		);

		fireEvent.change(screen.getByLabelText("Periode"), { target: { value: "GTE_1" } });
		expect(replace).toHaveBeenCalledWith("/laporan/kenaikan-berkala?filter=GTE_1", { scroll: false });

		fireEvent.change(screen.getByLabelText("Jenis SK"), { target: { value: "SK_KENAIKAN_PANGKAT_GOLONGAN" } });
		expect(replace).toHaveBeenCalledWith("/laporan/kenaikan-berkala?jenisSk=SK_KENAIKAN_PANGKAT_GOLONGAN", {
			scroll: false,
		});
	});

	it("restores filter and jenisSk from URL searchParams and renders TAHUN_INI subtitle", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date("2026-12-15T10:00:00Z"));
		mockQuery();
		vi.mocked(usePathname).mockReturnValue("/laporan/kenaikan-berkala");
		vi.mocked(useRouter).mockReturnValue({ replace: vi.fn() } as unknown as ReturnType<typeof useRouter>);
		vi.mocked(useSearchParams).mockReturnValue(
			new URLSearchParams("filter=TAHUN_INI&jenisSk=SK_KENAIKAN_PANGKAT_GOLONGAN") as ReturnType<
				typeof useSearchParams
			>,
		);

		render(<KenaikanBerkalaPageClient />);

		expect(useLaporanKenaikanBerkala).toHaveBeenLastCalledWith({
			filter: "TAHUN_INI",
			jenisSk: "SK_KENAIKAN_PANGKAT_GOLONGAN",
		});
		expect(screen.getByText("TAHUN: 2026")).toBeInTheDocument();
		expect(screen.getByRole("link", { name: "Simpan Ke Excel" })).toHaveAttribute(
			"href",
			"/api/proxy/laporan/kepegawaian/kenaikan_berkala/excel?filter=TAHUN_INI&jenisSk=SK_KENAIKAN_PANGKAT_GOLONGAN",
		);
	});

	it("renders empty state when API returns an empty array", () => {
		mockQuery({ data: [] });
		vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams() as ReturnType<typeof useSearchParams>);
		render(<KenaikanBerkalaPageClient />);
		expect(
			screen.getByText("Tidak ada pegawai yang dijadwalkan naik berkala pada periode dan jenis SK ini."),
		).toBeInTheDocument();
	});

	it("shows retry button when the report request fails", () => {
		const refetch = vi.fn();
		mockQuery({ data: undefined, isError: true, refetch });
		vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams() as ReturnType<typeof useSearchParams>);
		render(<KenaikanBerkalaPageClient />);
		fireEvent.click(screen.getByRole("button", { name: "Coba lagi" }));
		expect(refetch).toHaveBeenCalledOnce();
	});
});
