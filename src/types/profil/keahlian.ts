/**
 * keahlian — response & request types
 *
 * DIGENERATE OTOMATIS oleh docs/api/extract-types.js.
 * JANGAN diedit manual — jalankan ulang script bila spec berubah.
 *
 * Sumber: docs/api/{modul}/api.json
 * Endpoint : DELETE /profil/keahlian/lampiran/{id}, DELETE /profil/keahlian/{id}, GET /profil/keahlian, GET /profil/keahlian/lampiran/{id}, GET /profil/keahlian/lampiran/{id}/file, GET /profil/keahlian/{id}, GET /profil/keahlian/{id}/lampiran, POST /profil/keahlian, POST /profil/keahlian/lampiran, PUT /profil/keahlian/{id}
 */

import type { PageQuery } from "../_shared";

export interface KeahlianSearchParams extends PageQuery {
	biodataId: string; // minLength 1
	jenisKeahlianId?: number; // int64
	disetujui?: boolean;
}

export type {
	DeletedResult,
	JenisKeahlianResponse,
	KeahlianDetail,
	KeahlianLampiranPostRequest,
	KeahlianPostRequest,
	KeahlianPutRequest,
	KeahlianQuery,
	LampiranProfilQuery,
	LampiranRow,
	ListResultLampiranProfilQuery,
	PageableObject,
	PageKeahlianQuery,
	PageResultPageKeahlianQuery,
	SavedResultLong,
	SingleResultKeahlianDetail,
	SingleResultLampiranProfilQuery,
	SortObject,
} from "../_shared";
