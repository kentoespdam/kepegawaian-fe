/** @vitest-environment jsdom */
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useLaporanLta } from "@/hooks/laporan/useLaporanLta";
import { LepasTanggunganAnakPageClient } from "./page-client";

vi.mock("@/hooks/laporan/useLaporanLta", () => ({
	useLaporanLta: vi.fn(),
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

describe("LepasTanggunganAnakPageClient", () => {
	it("shows the report, exports the active period, and applies the selected period", () => {
		mockQuery();
		render(<LepasTanggunganAnakPageClient />);

		expect(screen.getByRole("heading", { name: "Daftar Anak Lepas Tanggungan" })).toBeInTheDocument();
		expect(screen.getByText("Anak Pegawai")).toBeInTheDocument();
		expect(screen.getByText("Pegawai Contoh")).toBeInTheDocument();
		expect(screen.getByRole("link", { name: "Simpan ke Excel" })).toHaveAttribute(
			"href",
			"/api/proxy/laporan/kepegawaian/lepas_tanggungan_anak/excel?filter=BULAN_INI",
		);

		fireEvent.change(screen.getByLabelText("Periode"), { target: { value: "GTE_1" } });
		fireEvent.click(screen.getByRole("button", { name: "Tampilkan" }));
		expect(useLaporanLta).toHaveBeenLastCalledWith("GTE_1");
	});

	it("renders an empty result from the API as an empty report row", () => {
		mockQuery({ data: [] });
		render(<LepasTanggunganAnakPageClient />);
		expect(screen.getByText("Tidak ada data")).toBeInTheDocument();
	});

	it("shows retry when the report request fails", () => {
		const refetch = vi.fn();
		mockQuery({ data: undefined, isError: true, refetch });
		render(<LepasTanggunganAnakPageClient />);
		fireEvent.click(screen.getByRole("button", { name: "Coba lagi" }));
		expect(refetch).toHaveBeenCalledOnce();
	});
});
