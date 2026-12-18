// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DataPegawaiToolbar } from "./data-pegawai-toolbar";

vi.mock("@/hooks/useFkOptions", () => ({
	useFkOptions: () => [],
}));

vi.mock("@/hooks/usePegawaiMasterOptions", () => ({
	useStatusPegawaiOptions: () => [{ value: "AKTIF", label: "Aktif" }],
	useStatusKerjaOptions: () => [{ value: "TETAP", label: "Tetap" }],
}));

afterEach(() => {
	cleanup();
});

describe("DataPegawaiToolbar", () => {
	it("opens an inline filter panel with all 7 filters inside a responsive grid", () => {
		render(<DataPegawaiToolbar values={{}} onFilterChange={vi.fn()} onReset={vi.fn()} hasActive={false} />);

		expect(document.getElementById("data-pegawai-filter-panel")).not.toBeInTheDocument();

		const toggle = screen.getByRole("button", { name: /^Filter/ });
		expect(toggle).toHaveAttribute("aria-expanded", "false");
		fireEvent.click(toggle);

		expect(toggle).toHaveAttribute("aria-expanded", "true");
		const panel = document.getElementById("data-pegawai-filter-panel");
		expect(panel).toBeInTheDocument();
		expect(panel).toHaveClass("border-t", "px-4", "py-4");

		const grid = panel?.firstElementChild;
		expect(grid).toHaveClass("grid-cols-1", "sm:grid-cols-2", "xl:grid-cols-3");

		for (const label of ["Organisasi", "Jabatan", "Profesi", "Golongan", "Grade", "Status Kerja", "Jenis Kelamin"]) {
			expect(screen.getByText(label)).toBeInTheDocument();
		}
		expect(screen.getByRole("combobox", { name: "Filter Organisasi" })).toHaveClass("h-11", "w-full", "min-w-0");
		expect(screen.getByRole("combobox", { name: "Jenis Kelamin" })).toHaveClass("h-11", "w-full");
		expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
	});

	it("shows active chips and removes a filter from its chip", () => {
		const onFilterChange = vi.fn();
		render(
			<DataPegawaiToolbar
				values={{ statusPegawai: "AKTIF", search: "budi" }}
				onFilterChange={onFilterChange}
				onReset={vi.fn()}
				hasActive
				onAddClick={vi.fn()}
			/>,
		);

		expect(screen.getByText("Status: Aktif")).toBeInTheDocument();
		expect(screen.queryByText("search")).not.toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Filter (2)" })).toBeInTheDocument();
		const reset = screen.getByRole("button", { name: "Reset" });
		expect(reset.parentElement).toHaveClass("flex-col", "sm:flex-row", "sm:flex-wrap", "max-sm:*:w-full");
		expect(screen.getByRole("button", { name: "Tambah" })).toBeInTheDocument();

		fireEvent.click(screen.getByRole("button", { name: "Hapus filter Status: Aktif" }));
		expect(onFilterChange).toHaveBeenCalledWith("statusPegawai", undefined);
	});
});
