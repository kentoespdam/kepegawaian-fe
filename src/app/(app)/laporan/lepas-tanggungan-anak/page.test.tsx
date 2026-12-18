/** @vitest-environment jsdom */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useLaporanLta } from "@/hooks/laporan/useLaporanLta";
import { LepasTanggunganAnakPageClient } from "./page-client";

vi.mock("@/hooks/laporan/useLaporanLta", () => ({
	useLaporanLta: vi.fn(),
}));

vi.mock("next/navigation", () => ({
	usePathname: vi.fn(),
	useRouter: vi.fn(),
	useSearchParams: vi.fn(),
}));

function mockQuery(overrides: Partial<ReturnType<typeof useLaporanLta>> = {}) {
	vi.mocked(useLaporanLta).mockReturnValue({
		data: [
			{
				id: 1,
				namaAnak: "Anak Pegawai",
				jenisKelamin: "L",
				tanggalLahir: "2008-12-01",
				umur: 18,
				statusPendidikan: "SMA",
				namaKaryawan: "Pegawai Contoh",
				nipam: "771100531",
				namaJabatan: "Staf",
			},
		],
		isPending: false,
		isError: false,
		isFetching: false,
		refetch: vi.fn(),
		...overrides,
	} as unknown as ReturnType<typeof useLaporanLta>);
}

afterEach(() => {
	cleanup();
});

describe("LepasTanggunganAnakPageClient", () => {
	it("shows the report, exports the active period, and applies period changes to the URL", () => {
		mockQuery();
		const replace = vi.fn();
		vi.mocked(usePathname).mockReturnValue("/laporan/lepas-tanggungan-anak");
		vi.mocked(useRouter).mockReturnValue({ replace } as unknown as ReturnType<typeof useRouter>);
		vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams() as ReturnType<typeof useSearchParams>);
		render(<LepasTanggunganAnakPageClient />);

		expect(screen.getByRole("heading", { name: "Daftar Anak Lepas Tanggungan" })).toBeInTheDocument();
		expect(screen.getByText("Anak Pegawai")).toBeInTheDocument();
		expect(screen.getByText("Pegawai Contoh")).toBeInTheDocument();
		expect(screen.getByRole("link", { name: "Simpan ke Excel" })).toHaveAttribute(
			"href",
			"/api/proxy/laporan/kepegawaian/lepas_tanggungan_anak/excel?filter=BULAN_INI",
		);

		fireEvent.change(screen.getByLabelText("Periode"), { target: { value: "GTE_1" } });
		expect(replace).toHaveBeenCalledWith("/laporan/lepas-tanggungan-anak?filter=GTE_1", { scroll: false });
	});

	it("restores a period from the URL when the page is opened", () => {
		mockQuery();
		vi.mocked(usePathname).mockReturnValue("/laporan/lepas-tanggungan-anak");
		vi.mocked(useRouter).mockReturnValue({ replace: vi.fn() } as unknown as ReturnType<typeof useRouter>);
		vi.mocked(useSearchParams).mockReturnValue(
			new URLSearchParams("filter=GTE_2") as ReturnType<typeof useSearchParams>,
		);
		render(<LepasTanggunganAnakPageClient />);

		expect(useLaporanLta).toHaveBeenLastCalledWith("GTE_2");
		expect(screen.getByRole("link", { name: "Simpan ke Excel" })).toHaveAttribute(
			"href",
			"/api/proxy/laporan/kepegawaian/lepas_tanggungan_anak/excel?filter=GTE_2",
		);
	});

	it("renders an empty result from the API as an empty report row", () => {
		mockQuery({ data: [] });
		render(<LepasTanggunganAnakPageClient />);
		expect(screen.getByText("Tidak ada anak yang akan lepas tanggungan pada periode ini.")).toBeInTheDocument();
	});

	it("shows retry when the report request fails", () => {
		const refetch = vi.fn();
		mockQuery({ data: undefined, isError: true, refetch });
		render(<LepasTanggunganAnakPageClient />);
		fireEvent.click(screen.getByRole("button", { name: "Coba lagi" }));
		expect(refetch).toHaveBeenCalledOnce();
	});
});
