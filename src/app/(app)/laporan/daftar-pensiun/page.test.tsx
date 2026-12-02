/** @vitest-environment jsdom */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useLaporanDaftarPensiun } from "@/hooks/laporan/useLaporanDaftarPensiun";
import { DaftarPensiunPageClient } from "./page-client";

vi.mock("@/hooks/laporan/useLaporanDaftarPensiun", () => ({
	useLaporanDaftarPensiun: vi.fn(),
}));

vi.mock("next/navigation", () => ({
	usePathname: vi.fn(),
	useRouter: vi.fn(),
	useSearchParams: vi.fn(),
}));

function mockQuery(overrides: Partial<ReturnType<typeof useLaporanDaftarPensiun>> = {}) {
	vi.mocked(useLaporanDaftarPensiun).mockReturnValue({
		data: [
			{
				id: 1,
				nama: "Budi Santoso",
				nipam: "771100531",
				namaJabatan: "Kepala Sub Bagian",
				tmtJabatan: "2022-03-01",
				pangkat: "-",
				golongan: "III/c",
				tmtGolongan: "2023-04-01",
				mkgTahun: 0,
				mkgBulan: 6,
				tmtKerja: "2000-01-15",
				mkTahun: 26,
				mkBulan: 11,
				jenjangPendidikan: "S1",
				jurusan: "Akuntansi",
				tahunLulus: 1996,
				tempatLahir: "-",
				tanggalLahir: "1970-05-10",
				tmtPensiun: "2026-12-01",
			},
		],
		isPending: false,
		isError: false,
		isFetching: false,
		isPlaceholderData: false,
		refetch: vi.fn(),
		...overrides,
	} as unknown as ReturnType<typeof useLaporanDaftarPensiun>);
}

afterEach(() => {
	cleanup();
	vi.useRealTimers();
});

describe("DaftarPensiunPageClient", () => {
	it("renders toolbar, centered heading, 16-column multi-row header, row values with 0 tenure & '-' sentinels, and URL sync", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date("2026-12-15T10:00:00Z"));
		mockQuery();
		const replace = vi.fn();
		vi.mocked(usePathname).mockReturnValue("/laporan/daftar-pensiun");
		vi.mocked(useRouter).mockReturnValue({ replace } as unknown as ReturnType<typeof useRouter>);
		vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams() as ReturnType<typeof useSearchParams>);

		render(<DaftarPensiunPageClient />);

		expect(screen.getByRole("heading", { name: "Daftar Pensiun" })).toBeInTheDocument();
		expect(
			screen.getByRole("heading", { name: "DAFTAR PEGAWAI YANG AKAN MENDAPATKAN HAK PENSIUN" }),
		).toBeInTheDocument();
		expect(screen.getByText("BULAN: DESEMBER 2026")).toBeInTheDocument();
		expect(screen.queryByRole("button", { name: /Tampilkan/i })).not.toBeInTheDocument();

		const expectedHeaders = [
			"NO",
			"NAMA",
			"NIPAM",
			"JABATAN",
			"TMT JABATAN",
			"PANGKAT",
			"GOL.",
			"TMT GOL",
			"MASA KERJA",
			"GOL. TERAKHIR",
			"MULAI BEKERJA",
			"SELURUH",
			"PENDIDIKAN",
			"TEMPAT/TGL. LAHIR",
			"TMT PENSIUN",
		];
		for (const heading of expectedHeaders) {
			expect(screen.getByRole("columnheader", { name: heading })).toBeInTheDocument();
		}
		expect(screen.getAllByRole("columnheader", { name: "TH" })).toHaveLength(2);
		expect(screen.getAllByRole("columnheader", { name: "BLN" })).toHaveLength(2);

		const cells = screen.getAllByRole("cell");
		expect(cells.map((cell) => cell.textContent)).toEqual([
			"1",
			"Budi Santoso",
			"771100531",
			"Kepala Sub Bagian",
			"1 Maret 2022",
			"-",
			"III/c",
			"1 April 2023",
			"0",
			"6",
			"15 Januari 2000",
			"26",
			"11",
			"S1 Akuntansi 1996",
			"10 Mei 1970",
			"1 Desember 2026",
		]);

		expect(screen.getByRole("link", { name: "Simpan Ke Excel" })).toHaveAttribute(
			"href",
			"/api/proxy/laporan/kepegawaian/daftar_pensiun/excel?filter=BULAN_INI",
		);

		fireEvent.change(screen.getByLabelText("Periode:"), { target: { value: "GTE_1" } });
		expect(replace).toHaveBeenCalledWith("/laporan/daftar-pensiun?filter=GTE_1", { scroll: false });
	});

	it("restores GTE_2 from URL searchParams and falls back to BULAN_INI for invalid filter", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date("2026-12-15T10:00:00Z"));
		mockQuery();
		vi.mocked(usePathname).mockReturnValue("/laporan/daftar-pensiun");
		vi.mocked(useRouter).mockReturnValue({ replace: vi.fn() } as unknown as ReturnType<typeof useRouter>);
		vi.mocked(useSearchParams).mockReturnValue(
			new URLSearchParams("filter=GTE_2") as ReturnType<typeof useSearchParams>,
		);

		render(<DaftarPensiunPageClient />);
		expect(useLaporanDaftarPensiun).toHaveBeenLastCalledWith("GTE_2");
		expect(screen.getByText("BULAN: FEBRUARI 2027")).toBeInTheDocument();
		expect(screen.getByRole("link", { name: "Simpan Ke Excel" })).toHaveAttribute(
			"href",
			"/api/proxy/laporan/kepegawaian/daftar_pensiun/excel?filter=GTE_2",
		);

		cleanup();
		vi.mocked(useSearchParams).mockReturnValue(
			new URLSearchParams("filter=INVALID") as ReturnType<typeof useSearchParams>,
		);
		render(<DaftarPensiunPageClient />);
		expect(useLaporanDaftarPensiun).toHaveBeenLastCalledWith("BULAN_INI");
	});

	it("shows loading, empty, and error states with retry", () => {
		vi.mocked(usePathname).mockReturnValue("/laporan/daftar-pensiun");
		vi.mocked(useRouter).mockReturnValue({ replace: vi.fn() } as unknown as ReturnType<typeof useRouter>);
		vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams() as ReturnType<typeof useSearchParams>);

		mockQuery({ data: undefined, isPending: true });
		render(<DaftarPensiunPageClient />);
		expect(screen.getByText("Memuat laporan daftar pensiun...")).toBeInTheDocument();

		cleanup();
		mockQuery({ data: [] });
		render(<DaftarPensiunPageClient />);
		expect(screen.getByText("Tidak ada pegawai yang akan pensiun pada periode ini.")).toBeInTheDocument();

		cleanup();
		const refetch = vi.fn();
		mockQuery({ data: undefined, isError: true, refetch });
		render(<DaftarPensiunPageClient />);
		expect(screen.getByRole("alert")).toHaveTextContent("Laporan gagal dimuat. Coba muat ulang data.");
		fireEvent.click(screen.getByRole("button", { name: "Coba lagi" }));
		expect(refetch).toHaveBeenCalledOnce();
	});
});
