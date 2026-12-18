/** @vitest-environment jsdom */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useLaporanKontrak } from "@/hooks/laporan/useLaporanKontrak";
import { formatKontrakDate, KontrakPageClient } from "./kontrak-page-client";

vi.mock("@/hooks/laporan/useLaporanKontrak", () => ({
	useLaporanKontrak: vi.fn(),
}));

vi.mock("next/navigation", () => ({
	usePathname: vi.fn(),
	useRouter: vi.fn(),
	useSearchParams: vi.fn(),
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

function setUrl(search = "") {
	const replace = vi.fn();
	vi.mocked(usePathname).mockReturnValue("/laporan/kontrak");
	vi.mocked(useRouter).mockReturnValue({ replace } as unknown as ReturnType<typeof useRouter>);
	vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams(search) as ReturnType<typeof useSearchParams>);
	return replace;
}

beforeEach(() => {
	vi.mocked(useLaporanKontrak).mockClear();
	setUrl();
	mockQuery();
});

afterEach(() => {
	cleanup();
});

describe("formatKontrakDate", () => {
	it("formats ISO dates and leaves missing values blank", () => {
		expect(formatKontrakDate("2026-03-17")).toBe("17 Maret 2026");
		expect(formatKontrakDate()).toBe("—");
	});
});

describe("KontrakPageClient", () => {
	it("shows contract details and writes the selected filter to the URL", () => {
		mockQuery();
		const replace = setUrl("foo=bar");
		render(<KontrakPageClient />);

		expect(screen.getByRole("heading", { name: "Monitoring kontrak" })).toBeInTheDocument();
		expect(screen.getByText("Pegawai Kontrak")).toBeInTheDocument();
		expect(screen.getByText("KTR-2026-01")).toBeInTheDocument();
		expect(screen.getByText("0 tahun 12 bulan")).toBeInTheDocument();

		fireEvent.change(screen.getByLabelText("Masa berlaku kontrak"), { target: { value: "THIS_MONTH" } });
		expect(replace).toHaveBeenCalledWith("/laporan/kontrak?foo=bar&filter=THIS_MONTH", { scroll: false });
	});

	it("defaults to AKTIF for empty or invalid URL values and restores valid values", () => {
		mockQuery();
		setUrl();
		render(<KontrakPageClient />);
		expect(useLaporanKontrak).toHaveBeenLastCalledWith("AKTIF");
		expect(screen.getByLabelText("Masa berlaku kontrak")).toHaveValue("AKTIF");

		cleanup();
		setUrl("filter=INVALID");
		render(<KontrakPageClient />);
		expect(useLaporanKontrak).toHaveBeenLastCalledWith("AKTIF");

		cleanup();
		setUrl("filter=ENDED&foo=bar");
		render(<KontrakPageClient />);
		expect(useLaporanKontrak).toHaveBeenLastCalledWith("ENDED");
		expect(screen.getByLabelText("Masa berlaku kontrak")).toHaveValue("ENDED");
	});

	it("renders all six filter choices in a select toolbar without horizontal scroll", () => {
		mockQuery();
		render(<KontrakPageClient />);

		const select = screen.getByLabelText("Masa berlaku kontrak");
		expect(select).toHaveClass("h-11", "w-full");
		expect(select.closest("aside")).toBeNull();

		const options = [
			"Tampilkan semua yang aktif",
			"Berakhir bulan ini",
			"Berakhir 1 bulan lagi",
			"Berakhir 2 bulan lagi",
			"Berakhir 3 bulan lagi",
			"Kontrak telah berakhir",
		];
		expect(Array.from(select.querySelectorAll("option")).map((option) => option.textContent)).toEqual(options);
	});

	it("shows an inline error with retry", () => {
		mockQuery({ data: undefined, isError: true });
		render(<KontrakPageClient />);

		expect(screen.getByRole("alert")).toHaveTextContent("Laporan kontrak gagal dimuat.");
		fireEvent.click(screen.getByRole("button", { name: "Coba lagi" }));
		expect(refetch).toHaveBeenCalled();
	});
});
