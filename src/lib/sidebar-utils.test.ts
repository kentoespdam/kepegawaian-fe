import { describe, expect, it } from "vitest";
import { MASTER_ENTITIES } from "@/config/entities";
import { PERMISSION } from "./auth/permissions";
import { entityGate, entityHref, filterVisibleEntities, MASTER_GATE } from "./sidebar-utils";

describe("entityHref", () => {
	it("returns custom href when provided", () => {
		expect(entityHref({ id: "dashboard", href: "/kepegawaian/dashboard" })).toBe("/kepegawaian/dashboard");
		expect(entityHref({ id: "pegawai", href: "/kepegawaian/data" })).toBe("/kepegawaian/data");
	});

	it("defaults to /master/{id} when href is omitted", () => {
		expect(entityHref({ id: "level" })).toBe("/master/level");
		expect(entityHref({ id: "grade" })).toBe("/master/grade");
	});

	it("ignores id when href is explicitly set", () => {
		expect(entityHref({ id: "pegawai", href: "/kepegawaian/data" })).not.toBe("/master/pegawai");
	});
});

describe("entityGate", () => {
	it("returns null when gate is explicitly null (always visible)", () => {
		expect(entityGate({ id: "dashboard", gate: null })).toBeNull();
	});

	it("returns the gate value when set to a string", () => {
		expect(entityGate({ id: "pegawai", gate: "pegawai" })).toBe("pegawai");
	});

	it("falls back to entity id when gate is undefined (master entities)", () => {
		expect(entityGate({ id: "level" })).toBe("level");
		expect(entityGate({ id: "grade" })).toBe("grade");
	});

	it("distinguishes null from undefined", () => {
		// null = no gate (always visible), undefined = fallback to id
		const withNull = entityGate({ id: "x", gate: null });
		const without = entityGate({ id: "x" });
		expect(withNull).toBeNull();
		expect(without).toBe("x");
	});
});

describe("MASTER_GATE — sidebar menu modul Master (regresi bug app-shell role `user`)", () => {
	// Konstruksi sama persis dengan AppShell (src/components/app-shell.tsx)
	const masterEntities = MASTER_ENTITIES.map((e) => ({ ...e, gate: MASTER_GATE }));

	// Set permission role USER (0 permission — ADR-0050 / BE ADR-0063):
	// hanya self-service; menu master disembunyikan.
	const roleUserPermissions = [
		PERMISSION.CUTI_READ,
		PERMISSION.KEPEGAWAIAN_READ,
		PERMISSION.LAPORAN_READ,
		PERMISSION.PEGAWAI_READ,
		PERMISSION.PENGGAJIAN_READ,
		PERMISSION.PROFIL_READ,
	];

	it("role dengan read-only (tanpa permission master) → menu master TIDAK tampil", () => {
		expect(filterVisibleEntities(masterEntities, roleUserPermissions)).toEqual([]);
	});

	it("MASTER_WRITE tanpa READ → menu master tampil", () => {
		expect(filterVisibleEntities(masterEntities, [PERMISSION.MASTER_WRITE])).toHaveLength(masterEntities.length);
	});

	it("MASTER_DELETE → menu master tampil", () => {
		expect(filterVisibleEntities(masterEntities, [PERMISSION.MASTER_DELETE])).toHaveLength(masterEntities.length);
	});

	it("role HRD (WRITE + DELETE + read-only lain) → menu master tampil", () => {
		expect(
			filterVisibleEntities(masterEntities, [
				...roleUserPermissions,
				PERMISSION.MASTER_WRITE,
				PERMISSION.MASTER_DELETE,
			]),
		).toHaveLength(masterEntities.length);
	});

	it("tanpa permission master → menu master tidak tampil (permission-only, tanpa shortcut)", () => {
		expect(filterVisibleEntities(masterEntities, [])).toEqual([]);
	});
});

describe("filterVisibleEntities — RBAC gate umum (permission-only)", () => {
	it("gate null (dashboard) → selalu tampil walau tanpa permission", () => {
		expect(
			filterVisibleEntities([{ id: "dashboard", label: "Dashboard", href: "/kepegawaian/dashboard", gate: null }], []),
		).toHaveLength(1);
	});

	it("gate string tunggal → butuh permission itu", () => {
		const entities = [
			{ id: "pegawai", label: "Data Pegawai", href: "/kepegawaian/data", gate: PERMISSION.PEGAWAI_READ },
		];
		expect(filterVisibleEntities(entities, [PERMISSION.PEGAWAI_READ])).toHaveLength(1);
		expect(filterVisibleEntities(entities, [])).toHaveLength(0);
	});

	it("Kepegawaian & Cuti Persetujuan gates → permission-only (tanpa role shortcut)", () => {
		const kepegawaianEntities = [
			{ id: "dashboard", label: "Dashboard", href: "/kepegawaian/dashboard", gate: null },
			{ id: "pegawai", label: "Data Pegawai", href: "/kepegawaian/data", gate: PERMISSION.PEGAWAI_READ },
			{ id: "terminasi", label: "Terminasi", href: "/kepegawaian/terminasi", gate: PERMISSION.KEPEGAWAIAN_READ },
		];
		expect(filterVisibleEntities(kepegawaianEntities, [])).toHaveLength(1);
		expect(filterVisibleEntities(kepegawaianEntities, [PERMISSION.PEGAWAI_READ])).toHaveLength(2);
		expect(
			filterVisibleEntities(kepegawaianEntities, [PERMISSION.PEGAWAI_READ, PERMISSION.KEPEGAWAIAN_READ]),
		).toHaveLength(3);
	});

	it("Penggajian setting & proses batch sub-groups gate filtering dengan PENGGAJIAN_READ", () => {
		const settingEntities = [
			{
				id: "komponen-gaji",
				label: "Setting Komponen Gaji",
				href: "/penggajian/setup/komponen",
				gate: PERMISSION.PENGGAJIAN_READ,
			},
			{
				id: "pendapatan-non-pajak",
				label: "Setting Pendapatan Non Pajak",
				href: "/penggajian/setup/pendapatan-non-pajak",
				gate: PERMISSION.PENGGAJIAN_READ,
			},
			{
				id: "tunjangan",
				label: "Setting Tunjangan",
				href: "/penggajian/setup/tunjangan",
				gate: PERMISSION.PENGGAJIAN_READ,
			},
			{
				id: "parameter-setting",
				label: "Setting Lain-lain",
				href: "/penggajian/setup/lain-lain",
				gate: PERMISSION.PENGGAJIAN_READ,
			},
			{
				id: "potongan-tkk",
				label: "Setting Ref Potongan TKK",
				href: "/penggajian/setup/potongan-tkk",
				gate: PERMISSION.PENGGAJIAN_READ,
			},
		];

		const prosesBatchEntities = [
			{
				id: "proses-gaji",
				label: "01. Proses Gaji Bulanan",
				href: "/penggajian/proses-gaji",
				gate: PERMISSION.PENGGAJIAN_READ,
			},
			{
				id: "verifikasi",
				label: "02. Verifikasi Gapok, Tunjangan & Potongan",
				href: "/penggajian/verifikasi",
				gate: PERMISSION.PENGGAJIAN_READ,
			},
			{
				id: "tambahan",
				label: "03. Tambah Komponen Gaji",
				href: "/penggajian/tambahan",
				gate: PERMISSION.PENGGAJIAN_READ,
			},
			{
				id: "persetujuan",
				label: "04. Persetujuan Akhir",
				href: "/penggajian/persetujuan",
				gate: PERMISSION.PENGGAJIAN_READ,
			},
		];

		expect(filterVisibleEntities(settingEntities, [PERMISSION.PENGGAJIAN_READ])).toHaveLength(5);
		expect(filterVisibleEntities(prosesBatchEntities, [PERMISSION.PENGGAJIAN_READ])).toHaveLength(4);
		expect(filterVisibleEntities(settingEntities, [])).toHaveLength(0);
		expect(filterVisibleEntities(prosesBatchEntities, [])).toHaveLength(0);
	});

	it("matriks skenario ADR-0063 §6 (USER 0 perm, HRD 15 perm, ADMIN 20 perm, ADMIN 0 perm)", () => {
		const navItems = [
			{ id: "dashboard", label: "Dashboard", href: "/kepegawaian/dashboard", gate: null },
			{ id: "pengajuan", label: "Pengajuan Cuti", href: "/cuti/pengajuan", gate: null },
			{ id: "persetujuan", label: "Persetujuan Cuti", href: "/cuti/persetujuan", gate: PERMISSION.CUTI_APPROVE },
			{ id: "pegawai", label: "Data Pegawai", href: "/kepegawaian/data", gate: PERMISSION.PEGAWAI_READ },
			{ id: "terminasi", label: "Terminasi", href: "/kepegawaian/terminasi", gate: PERMISSION.KEPEGAWAIAN_READ },
			{ id: "gaji", label: "Proses Gaji", href: "/penggajian/proses-gaji", gate: PERMISSION.PENGGAJIAN_READ },
			{ id: "roles", label: "Manajemen Role", href: "/sistem/roles", gate: PERMISSION.SYSTEM_MANAGE_ROLE },
			{ id: "users", label: "Manajemen User", href: "/sistem/users", gate: PERMISSION.SYSTEM_MANAGE_USER },
		];

		// USER (0 permission): hanya self-service
		expect(filterVisibleEntities(navItems, []).map((e) => e.id)).toEqual(["dashboard", "pengajuan"]);

		// HRD (15 permission operasional): tanpa SYSTEM_MANAGE_*
		const hrdPerms = [
			PERMISSION.MASTER_WRITE,
			PERMISSION.MASTER_DELETE,
			PERMISSION.PEGAWAI_READ,
			PERMISSION.PEGAWAI_WRITE,
			PERMISSION.PEGAWAI_DELETE,
			PERMISSION.KEPEGAWAIAN_READ,
			PERMISSION.KEPEGAWAIAN_WRITE,
			PERMISSION.KEPEGAWAIAN_DELETE,
			PERMISSION.PROFIL_READ,
			PERMISSION.PROFIL_APPROVE,
			PERMISSION.CUTI_READ,
			PERMISSION.CUTI_APPROVE,
			PERMISSION.CUTI_WRITE,
			PERMISSION.PENGGAJIAN_READ,
			PERMISSION.LAPORAN_READ,
		];
		expect(filterVisibleEntities(navItems, hrdPerms).map((e) => e.id)).toEqual([
			"dashboard",
			"pengajuan",
			"persetujuan",
			"pegawai",
			"terminasi",
			"gaji",
		]);

		// ADMIN (20 permission lengkap): semua 8 item tampil
		expect(filterVisibleEntities(navItems, Object.values(PERMISSION))).toHaveLength(8);
	});
});
