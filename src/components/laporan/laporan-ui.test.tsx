/** @vitest-environment jsdom */

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LaporanExportButton, LaporanFilterField, LaporanPageHeader, LaporanTableState } from "./laporan-ui";

afterEach(() => {
	cleanup();
});

describe("LaporanPageHeader", () => {
	it("renders title, description, and actions", () => {
		render(
			<LaporanPageHeader
				title="Daftar Pensiun"
				description="Data pegawai yang akan pensiun"
				actions={<button type="button">Ekspor</button>}
			/>,
		);

		expect(screen.getByRole("heading", { name: "Daftar Pensiun" })).toBeInTheDocument();
		expect(screen.getByText("Data pegawai yang akan pensiun")).toBeInTheDocument();
		expect(screen.getByRole("button", { name: "Ekspor" })).toBeInTheDocument();
	});
});

describe("LaporanFilterField", () => {
	it("renders select and connects its label", () => {
		const onChange = vi.fn();
		render(
			<LaporanFilterField
				id="periode"
				label="Periode"
				value="AKTIF"
				onChange={onChange}
				options={[
					{ value: "AKTIF", label: "Aktif" },
					{ value: "ENDED", label: "Berakhir" },
				]}
			/>,
		);

		const select = screen.getByLabelText("Periode");
		expect(select).toHaveClass("h-11", "w-full", "sm:min-w-44");
		fireEvent.change(select, { target: { value: "ENDED" } });
		expect(onChange).toHaveBeenCalledWith("ENDED");
	});

	it("renders date input and connects its label", () => {
		const onChange = vi.fn();
		render(
			<LaporanFilterField
				id="from-date"
				label="Tanggal Efektif Dari"
				type="date"
				value="2026-01-01"
				onChange={onChange}
			/>,
		);

		const input = screen.getByLabelText("Tanggal Efektif Dari");
		expect(input).toHaveAttribute("type", "date");
		fireEvent.change(input, { target: { value: "2026-02-01" } });
		expect(onChange).toHaveBeenCalledWith("2026-02-01");
	});
});

describe("LaporanTableState", () => {
	it("announces loading with text and skeleton rows", () => {
		render(<LaporanTableState variant="loading" message="Memuat laporan..." rows={3} />);

		const status = screen.getByRole("status");
		expect(status).toHaveAttribute("aria-busy", "true");
		expect(screen.getByText("Memuat laporan...")).toBeInTheDocument();
		expect(status.querySelectorAll(".animate-pulse")).toHaveLength(3);
	});

	it("shows an error icon, message, alert role, and retry action", () => {
		const onRetry = vi.fn();
		render(<LaporanTableState variant="error" message="Gagal memuat laporan." onRetry={onRetry} />);

		expect(screen.getByRole("alert")).toBeInTheDocument();
		expect(screen.getByText("Gagal memuat laporan.")).toBeInTheDocument();
		fireEvent.click(screen.getByRole("button", { name: "Coba lagi" }));
		expect(onRetry).toHaveBeenCalledTimes(1);
	});

	it("renders an empty message", () => {
		render(<LaporanTableState variant="empty" message="Tidak ada data pada periode ini." />);
		expect(screen.getByText("Tidak ada data pada periode ini.")).toBeInTheDocument();
	});
});

describe("LaporanExportButton", () => {
	it("renders a direct download link as an anchor", () => {
		render(<LaporanExportButton href="/api/proxy/laporan/excel" />);

		const link = screen.getByRole("link", { name: "Simpan ke Excel" });
		expect(link).toHaveAttribute("href", "/api/proxy/laporan/excel");
		expect(link).toHaveClass("h-11", "w-full", "sm:w-auto");
		expect(link.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
	});

	it("renders an async action button with busy state", () => {
		const onClick = vi.fn();
		const { rerender } = render(<LaporanExportButton onClick={onClick} />);

		fireEvent.click(screen.getByRole("button", { name: "Simpan ke Excel" }));
		expect(onClick).toHaveBeenCalledTimes(1);

		rerender(<LaporanExportButton onClick={onClick} loading />);
		const button = screen.getByRole("button", { name: "Menyiapkan Ekspor..." });
		expect(button).toBeDisabled();
		expect(button.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
	});
});
