/** @vitest-environment jsdom */
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { useLaporanMutasi } from "@/hooks/laporan/useLaporanMutasi";
import { MutasiPageClient } from "./mutasi-page-client";

vi.mock("@/hooks/laporan/useLaporanMutasi", () => ({
	useLaporanMutasi: vi.fn(),
}));

function createWrapper() {
	const qc = new QueryClient({
		defaultOptions: { queries: { retry: false } },
	});
	return function Wrapper({ children }: { children: ReactNode }) {
		return <QueryClientProvider client={qc}>{children}</QueryClientProvider>;
	};
}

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

		vi.mocked(useLaporanMutasi).mockReturnValue({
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
			isPending: false,
			isFetching: false,
			isError: false,
			error: null,
			refetch: vi.fn(),
		} as unknown as ReturnType<typeof useLaporanMutasi>);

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
});
