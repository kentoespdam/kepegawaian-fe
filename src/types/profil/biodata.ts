/**
 * biodata — response & request types
 *
 * DIGENERATE OTOMATIS oleh docs/api/extract-types.js.
 * JANGAN diedit manual — jalankan ulang script bila spec berubah.
 *
 * Sumber: docs/api/{modul}/api.json
 * Endpoint : DELETE /profil/biodata/{id}, GET /profil/biodata, GET /profil/biodata/list, GET /profil/biodata/{id}, GET /profil/biodata/{id}/dashboard, GET /profil/biodata/{id}/foto-profil, POST /profil/biodata, PUT /profil/biodata/{id}, PUT /profil/biodata/{id}/foto-profil
 */

import type { Agama, GolonganDarah, JenisKelamin, PageQuery, StatusKawin } from "../_shared";

export interface BiodataSearchParams extends PageQuery {
	nik?: string;
	nama?: string;
	jenisKelamin?: "LAKI_LAKI" | "PEREMPUAN";
	alamat?: string;
	isPegawai?: boolean;
}

export interface BiodataPutRequest {
	nik: string; // minLength 1
	nama: string; // minLength 1
	jenisKelamin: JenisKelamin;
	tempatLahir: string; // minLength 1
	tanggalLahir: string; // date
	alamat: string; // minLength 1
	telp?: string;
	agama: Agama;
	ibuKandung: string; // minLength 1
	pendidikanTerakhirId?: number; // int64, min 1
	golonganDarah?: GolonganDarah;
	statusKawin?: StatusKawin;
	notes?: string;
	isPegawai?: boolean;
}

export interface BiodataPostRequest {
	nik: string; // minLength 1
	nama: string; // minLength 1
	jenisKelamin: JenisKelamin;
	tempatLahir: string; // minLength 1
	tanggalLahir: string; // date
	alamat: string; // minLength 1
	telp?: string;
	agama: Agama;
	ibuKandung: string; // minLength 1
	pendidikanTerakhirId?: number; // int64, min 1
	golonganDarah?: GolonganDarah;
	statusKawin?: StatusKawin;
	notes?: string;
	isPegawai?: boolean;
}

export type {
	BiodataDashboardResponse,
	BiodataDetail,
	BiodataQuery,
	DeletedResult,
	JenjangPendidikanResponse,
	KartuIdentitasQuery,
	ListResultBiodataQuery,
	PageableObject,
	PageBiodataQuery,
	PageResultPageBiodataQuery,
	PendidikanDashboard,
	PendidikanQuery,
	SavedResultString,
	SingleResultBiodataDashboardResponse,
	SingleResultBiodataDetail,
	SortObject,
} from "../_shared";
