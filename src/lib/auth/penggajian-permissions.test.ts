import { describe, expect, it } from "vitest";
import { hasPermission } from "./can";
import { PERMISSION } from "./permissions";

describe("Penggajian permissions (ADR-0050 / BE ADR-0063)", () => {
	it("has 4 official underscore penggajian permissions", () => {
		expect(PERMISSION.PENGGAJIAN_READ).toBe("PENGGAJIAN_READ");
		expect(PERMISSION.PENGGAJIAN_WRITE).toBe("PENGGAJIAN_WRITE");
		expect(PERMISSION.PENGGAJIAN_PROCESS).toBe("PENGGAJIAN_PROCESS");
		expect(PERMISSION.PENGGAJIAN_DELETE).toBe("PENGGAJIAN_DELETE");
	});

	it("permission-only: empty permissions always denied", () => {
		expect(hasPermission([], PERMISSION.PENGGAJIAN_READ)).toBe(false);
		expect(hasPermission([], PERMISSION.PENGGAJIAN_WRITE)).toBe(false);
		expect(hasPermission([], PERMISSION.PENGGAJIAN_PROCESS)).toBe(false);
		expect(hasPermission([], PERMISSION.PENGGAJIAN_DELETE)).toBe(false);
	});

	it("requires exact matching permission", () => {
		expect(hasPermission([PERMISSION.PENGGAJIAN_READ], PERMISSION.PENGGAJIAN_READ)).toBe(true);
		expect(hasPermission([PERMISSION.PENGGAJIAN_READ], PERMISSION.PENGGAJIAN_PROCESS)).toBe(false);
		expect(hasPermission([PERMISSION.PENGGAJIAN_WRITE], PERMISSION.PENGGAJIAN_DELETE)).toBe(false);
	});
});
