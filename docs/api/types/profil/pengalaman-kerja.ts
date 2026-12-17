/**
 * pengalaman-kerja — response & request types
 *
 * DIGENERATE OTOMATIS oleh docs/api/extract-types.js.
 * JANGAN diedit manual — jalankan ulang script bila spec berubah.
 *
 * Sumber: docs/api/{modul}/api.json
 * Endpoint : DELETE /profil/pengalaman-kerja/lampiran/{id}, DELETE /profil/pengalaman-kerja/{id}, GET /profil/pengalaman-kerja, GET /profil/pengalaman-kerja/lampiran/{id}/detail, GET /profil/pengalaman-kerja/lampiran/{id}/file, GET /profil/pengalaman-kerja/lampiran/{id}/list, GET /profil/pengalaman-kerja/{id}, POST /profil/pengalaman-kerja, POST /profil/pengalaman-kerja/lampiran, PUT /profil/pengalaman-kerja/{id}
 */

import type { PageQuery } from "../_shared";

export interface PengalamanKerjaSearchParams extends PageQuery {
	biodataId: string; // minLength 1
	namaPerusahaan?: string;
	jabatan?: string;
}

export type {
	DeletedResult,
	LampiranProfilQuery,
	LampiranRow,
	ListResultLampiranProfilQuery,
	PageableObject,
	PagePengalamanKerjaQuery,
	PageResultPagePengalamanKerjaQuery,
	PengalamanKerjaDetail,
	PengalamanKerjaPostRequest,
	PengalamanKerjaPutRequest,
	PengalamanKerjaQuery,
	PengalamanLampiranPostRequest,
	SavedResultLong,
	SingleResultLampiranProfilQuery,
	SingleResultPengalamanKerjaDetail,
	SortObject,
} from "../_shared";
