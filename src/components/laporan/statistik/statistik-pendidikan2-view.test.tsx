/** @vitest-environment jsdom */
import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { exportStatistikPendidikan2Excel } from "@/lib/api/laporan/statistik";
import type { StatistikPendidikan2Response } from "@/types/laporan/kepegawaian";
import { StatistikPendidikan2View } from "./statistik-pendidikan2-view";

vi.mock("@/lib/api/laporan/statistik", () => ({
	exportStatistikPendidikan2Excel: vi.fn(),
}));

const ROW = {
	id: 1,
	pendidikan: "S1 Akuntansi",
	nonGolongan: 1,
	golonganA: 2,
	golonganB: 3,
	golonganC: 4,
	golonganD: 5,
	jmlGolongan: 15,
	kontrak: 6,
	capeg: 7,
	honorer: 8,
	tetap: 9,
	jmlStatusPegawai: 30,
	adm: 10,
	pelayanan: 11,
	teknik: 12,
	jmlUnitKerja: 33,
	pria: 13,
	wanita: 14,
	jmlJenisKelamin: 27,
} as StatistikPendidikan2Response;

afterEach(() => {
	cleanup();
	vi.clearAllMocks();
});

describe("StatistikPendidikan2View", () => {
	it("shows the empty state and disables export when there is no data", () => {
		render(<StatistikPendidikan2View data={[]} tahun={2026} bulan={3} />);

		expect(screen.getByText("Tidak ada data statistik pendidikan untuk periode ini.")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Simpan ke Excel" })).toBeDisabled();
	});

	it("renders the cross-tab table and async export with the standard loading label", async () => {
		let resolveExport!: () => void;
		vi.mocked(exportStatistikPendidikan2Excel).mockImplementation(
			() =>
				new Promise<void>((resolve) => {
					resolveExport = resolve;
				}),
		);

		render(<StatistikPendidikan2View data={[ROW]} tahun={2026} bulan={3} />);

		expect(screen.getByRole("columnheader", { name: "PENDIDIKAN" })).toBeInTheDocument();
		expect(screen.getByText("S1 Akuntansi")).toBeInTheDocument();
		expect(document.querySelector("thead")).toHaveClass("sticky", "top-0");

		const exportButton = screen.getByRole("button", { name: "Simpan ke Excel" });
		expect(exportButton).toBeEnabled();
		fireEvent.click(exportButton);

		const loadingButton = await screen.findByRole("button", { name: "Menyiapkan Ekspor..." });
		expect(loadingButton).toBeDisabled();
		expect(exportStatistikPendidikan2Excel).toHaveBeenCalledWith(2026, 3);

		resolveExport();
		await waitFor(() => {
			expect(screen.getByRole("button", { name: "Simpan ke Excel" })).toBeEnabled();
		});
	});
});
