/** @vitest-environment jsdom */
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useLaporanSo } from "@/hooks/laporan/useLaporanSo";
import { SoPageClient } from "./so-page-client";

vi.mock("@/hooks/laporan/useLaporanSo", () => ({
	useLaporanSo: vi.fn(),
}));

vi.mock("next/navigation", () => ({
	usePathname: vi.fn(),
	useRouter: vi.fn(),
	useSearchParams: vi.fn(),
}));

function mockQuery() {
	vi.mocked(useLaporanSo).mockReturnValue({
		data: [],
		isLoading: false,
		isError: false,
		error: null,
		refetch: vi.fn(),
	} as unknown as ReturnType<typeof useLaporanSo>);
}

function setUrl(search = "") {
	const replace = vi.fn();
	vi.mocked(usePathname).mockReturnValue("/laporan/so");
	vi.mocked(useRouter).mockReturnValue({ replace } as unknown as ReturnType<typeof useRouter>);
	vi.mocked(useSearchParams).mockReturnValue(new URLSearchParams(search) as ReturnType<typeof useSearchParams>);
	return replace;
}

beforeEach(() => {
	vi.mocked(useLaporanSo).mockClear();
	setUrl();
	mockQuery();
});

afterEach(() => {
	cleanup();
});

describe("SoPageClient", () => {
	it("defaults maxLevel to 6 and keeps format flat", () => {
		render(<SoPageClient />);

		expect(useLaporanSo).toHaveBeenLastCalledWith({ maxLevel: 6, format: "flat" });
		expect(screen.getByLabelText("Tampilkan hingga")).toHaveValue("6");
	});

	it.each(["2", "5", "6", "7"])("restores valid maxLevel %s from the URL", (value) => {
		setUrl(`maxLevel=${value}`);
		render(<SoPageClient />);

		expect(useLaporanSo).toHaveBeenLastCalledWith({ maxLevel: Number(value), format: "flat" });
		expect(screen.getByLabelText("Tampilkan hingga")).toHaveValue(value);
	});

	it.each(["3", "abc", ""])("falls back to maxLevel 6 for invalid URL value %s", (value) => {
		setUrl(`maxLevel=${value}`);
		render(<SoPageClient />);

		expect(useLaporanSo).toHaveBeenLastCalledWith({ maxLevel: 6, format: "flat" });
	});

	it("writes the selected maxLevel to the URL and preserves other parameters", () => {
		const replace = setUrl("foo=bar&maxLevel=6");
		render(<SoPageClient />);

		fireEvent.change(screen.getByLabelText("Tampilkan hingga"), { target: { value: "2" } });
		expect(replace).toHaveBeenCalledWith("/laporan/so?foo=bar&maxLevel=2", { scroll: false });
	});

	it("shows the standard panel skeleton while loading", () => {
		vi.mocked(useLaporanSo).mockReturnValue({
			data: undefined,
			isLoading: true,
			isError: false,
			error: null,
			refetch: vi.fn(),
		} as unknown as ReturnType<typeof useLaporanSo>);
		render(<SoPageClient />);

		const skeleton = screen.getByRole("region", { name: "Memuat struktur organisasi" });
		expect(skeleton).toHaveAttribute("aria-busy", "true");
		expect(skeleton).toHaveClass("rounded-lg", "border-border", "bg-card");
	});

	it("shows an error state with a retry that calls refetch", () => {
		const refetch = vi.fn();
		vi.mocked(useLaporanSo).mockReturnValue({
			data: undefined,
			isLoading: false,
			isError: true,
			error: new Error("boom"),
			refetch,
		} as unknown as ReturnType<typeof useLaporanSo>);
		render(<SoPageClient />);

		expect(screen.getByRole("alert")).toHaveTextContent("Gagal memuat data struktur organisasi: boom");
		fireEvent.click(screen.getByRole("button", { name: "Coba lagi" }));
		expect(refetch).toHaveBeenCalledOnce();
	});

	it("shows an empty state when no structure data exists", () => {
		render(<SoPageClient />);

		expect(
			screen.getByText("Belum ada struktur organisasi. Coba pilih kedalaman struktur lainnya."),
		).toBeInTheDocument();
	});
});
