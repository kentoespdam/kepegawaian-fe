/**
 * kartu-identitas — response & request types
 *
 * DIGENERATE OTOMATIS oleh docs/api/extract-types.js.
 * JANGAN diedit manual — jalankan ulang script bila spec berubah.
 *
 * Sumber: docs/api/{modul}/api.json
 * Endpoint : DELETE /profil/kartu-identitas/lampiran/{id}, DELETE /profil/kartu-identitas/{id}, GET /profil/kartu-identitas, GET /profil/kartu-identitas/lampiran/{id}, GET /profil/kartu-identitas/lampiran/{id}/file, GET /profil/kartu-identitas/{id}, GET /profil/kartu-identitas/{id}/lampiran, POST /profil/kartu-identitas, POST /profil/kartu-identitas/lampiran, PUT /profil/kartu-identitas/{id}
 */

import type { PageQuery } from "../_shared";

export interface KartuIdentitasSearchParams extends PageQuery {
	biodataId: string; // minLength 1
	jenisKartuId?: number; // int64
	nomorKartu?: string;
}

export type {
	DeletedResult,
	KartuIdentitasDetail,
	KartuIdentitasLampiranPostRequest,
	KartuIdentitasPostRequest,
	KartuIdentitasPutRequest,
	KartuIdentitasQuery,
	LampiranProfilQuery,
	LampiranRow,
	ListResultLampiranProfilQuery,
	PageableObject,
	PageKartuIdentitasQuery,
	PageResultPageKartuIdentitasQuery,
	SavedResultLong,
	SingleResultKartuIdentitasDetail,
	SingleResultLampiranProfilQuery,
	SortObject,
} from "../_shared";
