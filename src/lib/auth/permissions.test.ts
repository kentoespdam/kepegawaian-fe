import { describe, expect, it } from "vitest";
import { hasPermission } from "./can";
import { PERMISSION } from "./permissions";

/**
 * Katalog permission BE — snapshot dari `GET /system/permissions` (live, 2026-12-17, ADR-0050 / BE ADR-0063).
 *
 * Cara verifikasi ulang bila BE berubah:
 *   curl http://<BACKEND_URL>/system/permissions
 */
const BE_PERMISSION_CATALOG: string[] = [
	"CUTI_APPROVE",
	"CUTI_READ",
	"CUTI_WRITE",
	"KEPEGAWAIAN_DELETE",
	"KEPEGAWAIAN_READ",
	"KEPEGAWAIAN_WRITE",
	"LAPORAN_READ",
	"MASTER_DELETE",
	"MASTER_WRITE",
	"PEGAWAI_DELETE",
	"PEGAWAI_READ",
	"PEGAWAI_WRITE",
	"PENGGAJIAN_DELETE",
	"PENGGAJIAN_PROCESS",
	"PENGGAJIAN_READ",
	"PENGGAJIAN_WRITE",
	"PROFIL_APPROVE",
	"PROFIL_READ",
	"SYSTEM_MANAGE_ROLE",
	"SYSTEM_MANAGE_USER",
];
describe("PERMISSION — selaras dengan katalog BE /system/permissions", () => {
	const feValues: string[] = Object.values(PERMISSION);

	it("tidak ada permission phantom di FE (setiap konstanta ada di katalog BE)", () => {
		const phantoms = feValues.filter((v) => !BE_PERMISSION_CATALOG.includes(v));
		expect(phantoms).toEqual([]);
	});

	it("katalog BE tercakup penuh di FE (tidak ada permission BE yang hilang)", () => {
		const missing = BE_PERMISSION_CATALOG.filter((name) => !feValues.includes(name));
		expect(missing).toEqual([]);
	});

	it("seluruh konstanta menggunakan format underscore (tanpa colon)", () => {
		expect(feValues.some((v) => v.includes(":"))).toBe(false);
	});

	it("jumlah sama persis (20) dan tidak ada duplikat", () => {
		expect(feValues.length).toBe(BE_PERMISSION_CATALOG.length);
		expect(new Set(feValues).size).toBe(feValues.length);
	});
});

describe("hasPermission — permission-only (ADR-0050 / BE ADR-0063)", () => {
	it("lolos hanya bila permission ada di list permissions", () => {
		expect(hasPermission([PERMISSION.PEGAWAI_READ], PERMISSION.PEGAWAI_READ)).toBe(true);
		expect(hasPermission([PERMISSION.PEGAWAI_READ], PERMISSION.PEGAWAI_WRITE)).toBe(false);
	});

	it("list permissions kosong selalu ditolak", () => {
		expect(hasPermission([], PERMISSION.PEGAWAI_READ)).toBe(false);
		expect(hasPermission([], PERMISSION.SYSTEM_MANAGE_ROLE)).toBe(false);
	});

	it("format colon lama tidak match dengan konstanta underscore", () => {
		expect(hasPermission(["PEGAWAI:READ"], PERMISSION.PEGAWAI_READ)).toBe(false);
	});
});
