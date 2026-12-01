import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatistikTable } from "./statistik-table";
import { normalizeStandardStatistik } from "./types";

describe("Statistik Pegawai", () => {
	it("normalizes golongan data with gender breakdown", () => {
		const items = normalizeStandardStatistik("golongan", [
			{
				golongan: "B.1",
				pangkat: "Pelaksana Muda",
				jmlL: 68,
				jmlP: 12,
				total: 80,
				persen: 30.0,
			},
		]);

		expect(items).toHaveLength(1);
		expect(items[0]).toMatchObject({
			label: "B.1 - Pelaksana Muda",
			shortLabel: "B.1",
			lakiLaki: 68,
			perempuan: 12,
			total: 80,
			persen: 30.0,
		});
	});

	it("renders StatistikTable with gender columns and total footer", () => {
		const items = normalizeStandardStatistik("golongan", [
			{
				golongan: "A.2",
				pangkat: "Pelaksana Dasar Muda Tk.I",
				jmlL: 1,
				jmlP: 0,
				total: 1,
				persen: 0.4,
			},
			{
				golongan: "A.3",
				pangkat: "Pelaksana Dasar Madya",
				jmlL: 48,
				jmlP: 8,
				total: 56,
				persen: 21.0,
			},
		]);

		render(<StatistikTable items={items} categoryHeader="PANGKAT" showGenderColumns />);

		expect(screen.getByText("Pelaksana Dasar Muda Tk.I")).toBeInTheDocument();
		expect(screen.getByText("Pelaksana Dasar Madya")).toBeInTheDocument();
		expect(screen.getByText("Total Pegawai")).toBeInTheDocument();
		expect(screen.getByText("49")).toBeInTheDocument();
		expect(screen.getByText("57")).toBeInTheDocument();
	});

	it("renders empty state when items are empty", () => {
		render(<StatistikTable items={[]} categoryHeader="AGAMA" />);
		expect(screen.getByText("Tidak ada data rekapitulasi.")).toBeInTheDocument();
	});
});
