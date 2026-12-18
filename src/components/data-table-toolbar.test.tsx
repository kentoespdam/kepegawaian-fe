// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { DataTableToolbar } from "./data-table-toolbar";

afterEach(() => {
	cleanup();
});

describe("DataTableToolbar", () => {
	it("renders search, FK, page filters in a grid and actions in a separate row", () => {
		const onReset = vi.fn();
		const onFilterChange = vi.fn();

		render(
			<DataTableToolbar
				searchFields={[{ name: "nama", label: "Nama" }]}
				fkSources={[{ field: "jabatanId", entity: "jabatan", label: "Jabatan" }]}
				fkOptions={{ jabatanId: [{ value: "1", label: "Staff" }] }}
				values={{ jabatanId: "1" }}
				onFilterChange={onFilterChange}
				filters={
					<select aria-label="Tahun" defaultValue="2026">
						<option value="2026">2026</option>
					</select>
				}
				hasActive
				onReset={onReset}
			>
				<button type="button">Tambah</button>
			</DataTableToolbar>,
		);

		expect(screen.getByRole("textbox", { name: "Cari Nama" })).toHaveClass("h-11", "w-full", "min-w-0");
		const fkFilter = screen.getByRole("combobox", { name: "Filter Jabatan" });
		expect(fkFilter).toHaveTextContent("Staff");
		expect(fkFilter).toHaveClass("h-11", "w-full", "min-w-0");

		const tahun = screen.getByLabelText("Tahun");
		const filterGrid = tahun.closest(".grid");
		expect(filterGrid).toHaveClass("min-w-0", "grid-cols-1", "sm:grid-cols-2", "xl:grid-cols-3");

		const tambah = screen.getByRole("button", { name: "Tambah" });
		expect(tambah.parentElement).toHaveClass(
			"flex-col",
			"sm:flex-wrap",
			"sm:items-center",
			"sm:justify-end",
			"max-sm:*:w-full",
		);
		expect(filterGrid?.contains(tambah)).toBe(false);

		fireEvent.click(screen.getByRole("button", { name: "Reset" }));
		expect(onReset).toHaveBeenCalledTimes(1);
	});

	it("accepts page filters without actions", () => {
		render(
			<DataTableToolbar
				filters={
					<select aria-label="Status" defaultValue="ALL">
						<option value="ALL">Semua</option>
					</select>
				}
			/>,
		);

		expect(screen.getByLabelText("Status")).toBeInTheDocument();
		expect(screen.queryByRole("button", { name: "Reset" })).not.toBeInTheDocument();
	});
});
