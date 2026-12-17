/**
 * pelatihan — response & request types
 *
 * DIGENERATE OTOMATIS oleh docs/api/extract-types.js.
 * JANGAN diedit manual — jalankan ulang script bila spec berubah.
 *
 * Sumber: docs/api/{modul}/api.json
 * Endpoint : DELETE /profil/pelatihan/lampiran/{id}, DELETE /profil/pelatihan/{id}, GET /profil/pelatihan, GET /profil/pelatihan/lampiran/{id}, GET /profil/pelatihan/lampiran/{id}/file, GET /profil/pelatihan/{id}, GET /profil/pelatihan/{id}/lampiran, POST /profil/pelatihan, POST /profil/pelatihan/lampiran, PUT /profil/pelatihan/{id}
 */

import type { PageQuery } from "../_shared";

export interface PelatihanSearchParams extends PageQuery {
	biodataId: string; // minLength 1
	jenisPelatihanId?: number; // int64
	nama?: string;
	lembaga?: string;
}

export type {
	DeletedResult,
	LampiranProfilQuery,
	LampiranRow,
	ListResultLampiranProfilQuery,
	PageableObject,
	PagePelatihanQuery,
	PageResultPagePelatihanQuery,
	PelatihanDetail,
	PelatihanLampiranPostRequest,
	PelatihanPostRequest,
	PelatihanPutRequest,
	PelatihanQuery,
	SavedResultLong,
	SingleResultLampiranProfilQuery,
	SingleResultPelatihanDetail,
	SortObject,
} from "../_shared";
