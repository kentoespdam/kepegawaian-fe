import { describe, expect, it } from "vitest";
import { formatDateCustom, formatDateDotted, formatDateDottedFull, formatDateLong } from "./date";

describe("formatDateCustom", () => {
	it("formats standard date string correctly", () => {
		expect(formatDateCustom("2026-05-15T00:00:00.000Z")).toBe("15/mei/2026");
		expect(formatDateCustom("2026-01-01")).toBe("1/januari/2026");
		expect(formatDateCustom("2026-12-31")).toBe("31/desember/2026");
	});

	it("handles invalid or empty inputs gracefully", () => {
		expect(formatDateCustom(null)).toBe("-");
		expect(formatDateCustom(undefined)).toBe("-");
		expect(formatDateCustom("invalid-date")).toBe("-");
		expect(formatDateCustom("2026-02-30")).toBe("-");
	});
});

describe("formatDateLong", () => {
	it("formats valid ISO dates in long Indonesian format and falls back to an em dash", () => {
		expect(formatDateLong("2026-03-17")).toBe("17 Maret 2026");
		expect(formatDateLong("2026-03-17T00:00:00")).toBe("17 Maret 2026");
		expect(formatDateLong(null)).toBe("—");
		expect(formatDateLong(undefined)).toBe("—");
		expect(formatDateLong("")).toBe("—");
		expect(formatDateLong("2026-02-30")).toBe("—");
	});
});

describe("formatDateDottedFull", () => {
	it("formats valid ISO dates to dd.mm.yyyy with leading zeros", () => {
		expect(formatDateDottedFull("2026-03-17")).toBe("17.03.2026");
		expect(formatDateDottedFull("1997-11-01T00:00:00")).toBe("01.11.1997");
		expect(formatDateDottedFull("2024-02-29")).toBe("29.02.2024");
	});

	it("validates the date and falls back to an em dash", () => {
		expect(formatDateDottedFull(null)).toBe("—");
		expect(formatDateDottedFull(undefined)).toBe("—");
		expect(formatDateDottedFull("")).toBe("—");
		expect(formatDateDottedFull("-")).toBe("—");
		expect(formatDateDottedFull("2026-02-30")).toBe("—");
		expect(formatDateDottedFull("2023-02-29")).toBe("—");
		expect(formatDateDottedFull("0000-00-00")).toBe("—");
		expect(formatDateDottedFull("01.04.2019")).toBe("—");
	});
});

describe("formatDateDotted", () => {
	it("formats date to dd.mm.yy correctly with leading zeros", () => {
		expect(formatDateDotted("2026-05-05T00:00:00.000Z")).toBe("05.05.26");
		expect(formatDateDotted("2026-01-01")).toBe("01.01.26");
		expect(formatDateDotted("2026-12-31")).toBe("31.12.26");
	});

	it("handles invalid or empty inputs gracefully", () => {
		expect(formatDateDotted(null)).toBe("-");
		expect(formatDateDotted(undefined)).toBe("-");
		expect(formatDateDotted("invalid-date")).toBe("-");
		expect(formatDateDotted("2026-02-30")).toBe("-");
	});
});
