/** @vitest-environment jsdom */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useLaporanKontrak } from "@/hooks/laporan/useLaporanKontrak";
import { formatKontrakDate, KontrakPageClient } from "./kontrak-page-client";

vi.mock("@/hooks/laporan/useLaporanKontrak", () => ({
	useLaporanKontrak: vi.fn(),
}));

const refetch = vi.fn();

function mockQuery(overrides: Partial<ReturnType<typeof useLaporanKontrak>> = {}) {
	vi.mocked(useLaporanKontrak).mockReturnValue({
		data: [
			{
				nipam: "771100531",
				nama: "Pegawai Kontrak",
				nomorKontrak: "KTR-2026-01",
				namaOrganisasi: "Bagian Umum",
				namaJabatan: "Staf Administrasi",
				tanggalMulai: "2025-12-01",
				tanggalSelesai: "2026-12-01",
				sisaTahun: 0,
				sisaBulan: 12,
			},
		],
		isPending: false,
		isError: false,
		isFetching: false,
		isPlaceholderData: false,
		refetch,
		...overrides,
	} as unknown as ReturnType<typeof useLaporanKontrak>);
}

afterEach(() => {
	cleanup();
});

describe("formatKontrakDate", () => {
	it("formats ISO dates and leaves missing values blank", () => {
		expect(formatKontrakDate("2026-03-17")).toBe("17 Mar 2026");
		expect(formatKontrakDate()).toBe("—");
	});
});

describe("KontrakPageClient", () => {
	it("shows contract details and changes the active API filter", () => {
		mockQuery();
		render(<KontrakPageClient />);

		expect(screen.getByRole("heading", { name: "Monitoring kontrak" })).toBeInTheDocument();
		expect(screen.getByText("Pegawai Kontrak")).toBeInTheDocument();
		expect(screen.getByText("KTR-2026-01")).toBeInTheDocument();
		expect(screen.getByText("0 tahun 12 bulan")).toBeInTheDocument();

		fireEvent.click(screen.getByRole("button", { name: "Berakhir bulan ini" }));
		expect(useLaporanKontrak).toHaveBeenLastCalledWith("THIS_MONTH");
	});

	it("renders all six filter choices in a responsive wrapped grid without horizontal scroll", () => {
		mockQuery();
		render(<KontrakPageClient />);

		const fieldset = screen.getByRole("group", { name: "Filter kontrak" });
		expect(fieldset).toHaveClass("grid", "grid-cols-1", "sm:grid-cols-2", "lg:grid-cols-1");
		expect(fieldset).not.toHaveClass("overflow-x-auto");

		const options = [
			"Tampilkan semua yang aktif",
			"Berakhir bulan ini",
			"Berakhir 1 bulan lagi",
			"Berakhir 2 bulan lagi",
			"Berakhir 3 bulan lagi",
			"Kontrak telah berakhir",
		];
		for (const name of options) {
			const button = screen.getByRole("button", { name });
			expect(button).toHaveClass("min-h-11", "w-full");
			expect(button).not.toHaveClass("shrink-0");
		}
		expect(screen.getAllByRole("button", { pressed: false }).some((b) => options.includes(b.textContent ?? ""))).toBe(
			true,
		);
	});

	it("shows an inline error with retry", () => {
		mockQuery({ data: undefined, isError: true });
		render(<KontrakPageClient />);

		expect(screen.getByRole("alert")).toHaveTextContent("Laporan kontrak gagal dimuat.");
		fireEvent.click(screen.getByRole("button", { name: "Coba lagi" }));
		expect(refetch).toHaveBeenCalled();
	});
});
