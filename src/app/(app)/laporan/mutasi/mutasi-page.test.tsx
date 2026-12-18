/** @vitest-environment jsdom */
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { ReactNode } from "react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useLaporanMutasi } from "@/hooks/laporan/useLaporanMutasi";
import { MutasiPageClient } from "./mutasi-page-client";

vi.mock("@/hooks/laporan/useLaporanMutasi", () => ({
	useLaporanMutasi: vi.fn(),
}));

vi.mock("next/navigation", () => ({
	usePathname: vi.fn(),
	useRouter: vi.fn(),
	useSearchParams: vi.fn(),
}));

function createWrapper() {
	const qc = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return function Wrapper({ children }: { children: ReactNode }) {
		return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
	};
}

function mockQuery(overrides: Partial<ReturnType<typeof useLaporanMutasi>> = {}) {
	vi.mocked(useLaporanMutasi).mockReturnValue({
		data: [],
		isPending: false,
		isFetching: false,
		isError: false,
		error: null,
		refetch: vi.fn(),
		...overrides,
	} as unknown as ReturnType<typeof useLaporanMutasi>);
}

function setUrl(search = "") {
	const replace = vi.fn();
	vi.mocked(usePathname).mockReturnValue("/laporan/mutasi");
	vi.mocked(useRouter).mockReturnValue({ replace } as unknown as ReturnType<typeof useRouter>);
	vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams(search) as ReturnType<typeof useSearchParams>);
	return replace;
}

const DEFAULT_FILTERS = { fromDate: "2026-01-01", toDate: "2026-12-15", jenisMutasi: "" };

beforeEach(() => {
	vi.mocked(useLaporanMutasi).mockClear();
	setUrl();
	mockQuery();
});

afterEach(() => {
	cleanup();
	vi.useRealTimers();
});

describe("MutasiPageClient", () => {
	it("merender baris dengan NIPAM/TMT sama serta baris identik tanpa duplicate key error", async () => {
		const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

		const identicalRow = {
			jenisMutasi: "MUTASI_JABATAN" as const,
			nipam: "900800456",
			nama: "Pegawai A",
			tmtBerlaku: "2026-03-01",
			namaOrganisasiLama: "Unit Lama",
			namaJabatanLama: "Staf",
			namaOrganisasi: "Unit Baru",
			namaJabatan: "Kepala Seksi",
			notes: "SK 001",
		};

		mockQuery({
			data: [
				identicalRow,
				{ ...identicalRow },
				{
					...identicalRow,
					jenisMutasi: "MUTASI_LOKER" as const,
					nama: "Pegawai B",
					notes: "SK 002",
				},
			],
		});

		render(<MutasiPageClient />, { wrapper: createWrapper() });

		await waitFor(() => {
			expect(screen.getAllByText("Pegawai A")).toHaveLength(2);
			expect(screen.getByText("Pegawai B")).toBeInTheDocument();
		});

		const duplicateKeyCalls = consoleErrorSpy.mock.calls.filter((call) =>
			String(call[0]).includes("Encountered two children with the same key"),
		);
		expect(duplicateKeyCalls.length).toBe(0);

		consoleErrorSpy.mockRestore();
	});

	it("uses the start of the current year and today when URL dates are missing", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date("2026-12-15T10:00:00Z"));
		render(<MutasiPageClient />, { wrapper: createWrapper() });

		expect(useLaporanMutasi).toHaveBeenLastCalledWith(DEFAULT_FILTERS);
		expect(screen.getByLabelText("Tanggal Efektif — Dari")).toHaveValue("2026-01-01");
		expect(screen.getByLabelText("Sampai")).toHaveValue("2026-12-15");
		expect(screen.getByLabelText("Jenis Mutasi")).toHaveValue("");
	});

	it("restores valid URL filters and other URL parameters are not passed to the query", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date("2026-12-15T10:00:00Z"));
		setUrl("fromDate=2026-02-01&toDate=2026-03-31&jenisMutasi=MUTASI_JABATAN&foo=bar");
		render(<MutasiPageClient />, { wrapper: createWrapper() });

		expect(useLaporanMutasi).toHaveBeenLastCalledWith({
			fromDate: "2026-02-01",
			toDate: "2026-03-31",
			jenisMutasi: "MUTASI_JABATAN",
		});
		expect(screen.getByLabelText("Tanggal Efektif — Dari")).toHaveValue("2026-02-01");
		expect(screen.getByLabelText("Sampai")).toHaveValue("2026-03-31");
		expect(screen.getByLabelText("Jenis Mutasi")).toHaveValue("MUTASI_JABATAN");
	});

	it.each([
		"fromDate=2026-02-01",
		"toDate=2026-03-31",
		"fromDate=2026-02-30&toDate=2026-03-31",
		"fromDate=abc&toDate=2026-03-31",
		"fromDate=2026-03-01&toDate=2026-02-01",
	])("falls back to the default date pair for invalid URL dates: %s", (search) => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date("2026-12-15T10:00:00Z"));
		setUrl(search);
		render(<MutasiPageClient />, { wrapper: createWrapper() });

		expect(useLaporanMutasi).toHaveBeenLastCalledWith(DEFAULT_FILTERS);
	});

	it("keeps the draft local and writes the URL only when Cari is pressed", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date("2026-12-15T10:00:00Z"));
		const replace = setUrl("foo=bar");
		render(<MutasiPageClient />, { wrapper: createWrapper() });

		fireEvent.change(screen.getByLabelText("Tanggal Efektif — Dari"), { target: { value: "2026-02-01" } });
		fireEvent.change(screen.getByLabelText("Sampai"), { target: { value: "2026-02-28" } });
		fireEvent.change(screen.getByLabelText("Jenis Mutasi"), { target: { value: "MUTASI_JABATAN" } });
		expect(replace).not.toHaveBeenCalled();
		expect(useLaporanMutasi).toHaveBeenLastCalledWith(DEFAULT_FILTERS);

		fireEvent.click(screen.getByRole("button", { name: "Cari" }));
		expect(replace).toHaveBeenCalledWith(
			"/laporan/mutasi?foo=bar&fromDate=2026-02-01&toDate=2026-02-28&jenisMutasi=MUTASI_JABATAN",
			{ scroll: false },
		);
	});

	it("removes jenisMutasi from the URL when the filter is cleared", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date("2026-12-15T10:00:00Z"));
		const replace = setUrl("fromDate=2026-02-01&toDate=2026-03-31&jenisMutasi=MUTASI_JABATAN");
		render(<MutasiPageClient />, { wrapper: createWrapper() });

		fireEvent.change(screen.getByLabelText("Jenis Mutasi"), { target: { value: "" } });
		fireEvent.click(screen.getByRole("button", { name: "Cari" }));
		expect(replace).toHaveBeenCalledWith("/laporan/mutasi?fromDate=2026-02-01&toDate=2026-03-31", { scroll: false });
	});

	it("restores the draft and query filters when the URL changes (back/forward)", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date("2026-12-15T10:00:00Z"));
		setUrl("fromDate=2026-02-01&toDate=2026-03-31&jenisMutasi=MUTASI_JABATAN");
		const { rerender } = render(<MutasiPageClient />, { wrapper: createWrapper() });

		expect(screen.getByLabelText("Tanggal Efektif — Dari")).toHaveValue("2026-02-01");

		setUrl("fromDate=2026-04-01&toDate=2026-05-31&jenisMutasi=MUTASI_LOKER");
		rerender(<MutasiPageClient />);

		expect(useLaporanMutasi).toHaveBeenLastCalledWith({
			fromDate: "2026-04-01",
			toDate: "2026-05-31",
			jenisMutasi: "MUTASI_LOKER",
		});
		expect(screen.getByLabelText("Tanggal Efektif — Dari")).toHaveValue("2026-04-01");
		expect(screen.getByLabelText("Sampai")).toHaveValue("2026-05-31");
		expect(screen.getByLabelText("Jenis Mutasi")).toHaveValue("MUTASI_LOKER");
	});
});
