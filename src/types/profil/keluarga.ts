/**
 * keluarga — response & request types
 *
 * DIGENERATE OTOMATIS oleh docs/api/extract-types.js.
 * JANGAN diedit manual — jalankan ulang script bila spec berubah.
 *
 * Sumber: docs/api/{modul}/api.json
 * Endpoint : DELETE /profil/keluarga/lampiran/{id}, DELETE /profil/keluarga/{id}, GET /profil/keluarga, GET /profil/keluarga/lampiran/{id}, GET /profil/keluarga/lampiran/{id}/file, GET /profil/keluarga/{id}, GET /profil/keluarga/{id}/lampiran, POST /profil/keluarga, POST /profil/keluarga/lampiran, PUT /profil/keluarga/{id}
 */

import type { PageQuery } from "../_shared";

export interface KeluargaSearchParams extends PageQuery {
	biodataId: string; // minLength 1
	hubunganKeluarga?: number; // int32
	jenisKelamin?: number; // int32
	isDeleted?: boolean;
}

export type {
	DeletedResult,
	JenjangPendidikanResponse,
	LampiranProfilQuery,
	LampiranRow,
	ListResultLampiranProfilQuery,
	PageableObject,
	PageProfilKeluargaQuery,
	PageResultPageProfilKeluargaQuery,
	ProfilKeluargaDetail,
	ProfilKeluargaLampiranPostRequest,
	ProfilKeluargaPostRequest,
	ProfilKeluargaPutRequest,
	ProfilKeluargaQuery,
	SavedResultLong,
	SingleResultLampiranProfilQuery,
	SingleResultProfilKeluargaDetail,
	SortObject,
} from "../_shared";
