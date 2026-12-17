/**
 * permissions — response & request types
 *
 * DIGENERATE OTOMATIS oleh docs/api/extract-types.js.
 * JANGAN diedit manual — jalankan ulang script bila spec berubah.
 *
 * Sumber: docs/api/{modul}/api.json
 * Endpoint : GET /system/permissions
 */

import type { Envelope } from "../_shared";

export type ListResultAppPermission = Envelope<
	(
		| "MASTER_WRITE"
		| "MASTER_DELETE"
		| "PEGAWAI_READ"
		| "PEGAWAI_WRITE"
		| "PEGAWAI_DELETE"
		| "KEPEGAWAIAN_READ"
		| "KEPEGAWAIAN_WRITE"
		| "KEPEGAWAIAN_DELETE"
		| "PROFIL_READ"
		| "PROFIL_APPROVE"
		| "CUTI_READ"
		| "CUTI_APPROVE"
		| "CUTI_WRITE"
		| "PENGGAJIAN_READ"
		| "PENGGAJIAN_WRITE"
		| "PENGGAJIAN_DELETE"
		| "PENGGAJIAN_PROCESS"
		| "LAPORAN_READ"
		| "SYSTEM_MANAGE_USER"
		| "SYSTEM_MANAGE_ROLE"
	)[]
>;
