/**
 * profil — response & request types
 *
 * DIGENERATE OTOMATIS oleh docs/api/extract-types.js.
 * JANGAN diedit manual — jalankan ulang script bila spec berubah.
 *
 * Sumber: docs/api/{modul}/api.json
 * Endpoint : DELETE /admin/profil/kartu-identitas/lampiran/{id}, DELETE /admin/profil/kartu-identitas/{id}, DELETE /admin/profil/keahlian/lampiran/{id}, DELETE /admin/profil/keahlian/{id}, DELETE /admin/profil/keluarga/lampiran/{id}, DELETE /admin/profil/keluarga/{id}, DELETE /admin/profil/pelatihan/lampiran/{id}, DELETE /admin/profil/pelatihan/{id}, DELETE /admin/profil/pendidikan/lampiran/{id}, DELETE /admin/profil/pendidikan/{id}, DELETE /admin/profil/pengalaman-kerja/lampiran/{id}, DELETE /admin/profil/pengalaman-kerja/{id}, DELETE /penggajian/profil/{id}, GET /admin/profil/biodata, GET /admin/profil/biodata/list, GET /admin/profil/biodata/{id}, GET /admin/profil/biodata/{id}/dashboard, GET /admin/profil/biodata/{id}/foto-profil, GET /admin/profil/kartu-identitas, GET /admin/profil/kartu-identitas/lampiran/{id}, GET /admin/profil/kartu-identitas/lampiran/{id}/file, GET /admin/profil/kartu-identitas/{id}, GET /admin/profil/kartu-identitas/{id}/lampiran, GET /admin/profil/keahlian, GET /admin/profil/keahlian/lampiran/{id}, GET /admin/profil/keahlian/lampiran/{id}/file, GET /admin/profil/keahlian/{id}, GET /admin/profil/keahlian/{id}/lampiran, GET /admin/profil/keluarga, GET /admin/profil/keluarga/lampiran/{id}, GET /admin/profil/keluarga/lampiran/{id}/file, GET /admin/profil/keluarga/{id}, GET /admin/profil/keluarga/{id}/lampiran, GET /admin/profil/lampiran/file/{jenis}/{id}, GET /admin/profil/pelatihan, GET /admin/profil/pelatihan/lampiran/{id}, GET /admin/profil/pelatihan/lampiran/{id}/file, GET /admin/profil/pelatihan/{id}, GET /admin/profil/pelatihan/{id}/lampiran, GET /admin/profil/pendidikan, GET /admin/profil/pendidikan/lampiran/{id}/detail, GET /admin/profil/pendidikan/lampiran/{id}/file, GET /admin/profil/pendidikan/lampiran/{id}/list, GET /admin/profil/pendidikan/{id}, GET /admin/profil/pengalaman-kerja, GET /admin/profil/pengalaman-kerja/lampiran/{id}/detail, GET /admin/profil/pengalaman-kerja/lampiran/{id}/file, GET /admin/profil/pengalaman-kerja/lampiran/{id}/list, GET /admin/profil/pengalaman-kerja/{id}, GET /penggajian/profil, GET /penggajian/profil/list, GET /penggajian/profil/{id}, PATCH /admin/profil/{id}, POST /admin/profil/kartu-identitas, POST /admin/profil/kartu-identitas/lampiran, POST /admin/profil/keahlian, POST /admin/profil/keahlian/lampiran, POST /admin/profil/keluarga, POST /admin/profil/keluarga/lampiran, POST /admin/profil/pelatihan, POST /admin/profil/pelatihan/lampiran, POST /admin/profil/pendidikan, POST /admin/profil/pendidikan/lampiran, POST /admin/profil/pengalaman-kerja, POST /admin/profil/pengalaman-kerja/lampiran, POST /penggajian/profil, PUT /admin/profil/kartu-identitas/{id}, PUT /admin/profil/keahlian/{id}, PUT /admin/profil/keluarga/{id}, PUT /admin/profil/pelatihan/{id}, PUT /admin/profil/pendidikan/{id}, PUT /admin/profil/pengalaman-kerja/{id}, PUT /penggajian/profil/{id}
 */

import type {
	Agama,
	Envelope,
	GajiProfilResponse,
	JenisKelamin,
	Page,
	PageEnvelope,
	PageQuery,
	StatusKawin,
} from "../_shared";

export interface ProfilSearchParams extends PageQuery {
	nama?: string;
	biodataId: string; // minLength 1
	namaPerusahaan?: string;
	jabatan?: string;
	jenjangId?: number; // int64
	gelarDepan?: string;
	gelarBelakang?: string;
	jurusan?: string;
	institusi?: string;
	kota?: string;
	tahunMasuk?: number; // int32
	tahunLulus?: number; // int32
	gpa?: number; // double
	isLatest?: boolean;
	jenisPelatihanId?: number; // int64
	lembaga?: string;
	hubunganKeluarga?: number; // int32
	jenisKelamin?: number; // int32
	isDeleted?: boolean;
	jenisKeahlianId?: number; // int64
	disetujui?: boolean;
	jenisKartuId?: number; // int64
	nomorKartu?: string;
	nik?: string;
	alamat?: string;
	isPegawai?: boolean;
}

export type SingleResultGajiProfilResponse = Envelope<GajiProfilResponse>;

export interface GajiProfilPutRequest {
	nama: string; // minLength 1
}

export type PageGajiProfilResponse = Page<GajiProfilResponse>;

export type PageResultPageGajiProfilResponse = PageEnvelope<GajiProfilResponse>;

export interface GajiProfilPostRequest {
	nama: string; // minLength 1
}

export type ListResultGajiProfilResponse = Envelope<GajiProfilResponse[]>;

export interface BiodataPatchRequest {
	nama?: string;
	alamat?: string;
	jenisKelamin?: JenisKelamin;
	statusKawin?: StatusKawin;
	agama?: Agama;
	tempatLahir?: string;
	tanggalLahir?: string; // date
	ibuKandung?: string;
	telp?: string;
}

export type {
	BiodataDashboardResponse,
	BiodataDetail,
	BiodataQuery,
	DeletedResult,
	GajiProfilResponse,
	JenisKeahlianResponse,
	JenjangPendidikanResponse,
	KartuIdentitasDetail,
	KartuIdentitasLampiranPostRequest,
	KartuIdentitasPostRequest,
	KartuIdentitasPutRequest,
	KartuIdentitasQuery,
	KeahlianDetail,
	KeahlianLampiranPostRequest,
	KeahlianPostRequest,
	KeahlianPutRequest,
	KeahlianQuery,
	LampiranProfilQuery,
	LampiranRow,
	ListResultBiodataQuery,
	ListResultLampiranProfilQuery,
	PageableObject,
	PageBiodataQuery,
	PageKartuIdentitasQuery,
	PageKeahlianQuery,
	PagePelatihanQuery,
	PagePendidikanQuery,
	PagePengalamanKerjaQuery,
	PageProfilKeluargaQuery,
	PageResultPageBiodataQuery,
	PageResultPageKartuIdentitasQuery,
	PageResultPageKeahlianQuery,
	PageResultPagePelatihanQuery,
	PageResultPagePendidikanQuery,
	PageResultPagePengalamanKerjaQuery,
	PageResultPageProfilKeluargaQuery,
	PelatihanDetail,
	PelatihanLampiranPostRequest,
	PelatihanPostRequest,
	PelatihanPutRequest,
	PelatihanQuery,
	PendidikanDashboard,
	PendidikanLampiranPostRequest,
	PendidikanPostRequest,
	PendidikanPutRequest,
	PendidikanQuery,
	PengalamanKerjaDetail,
	PengalamanKerjaPostRequest,
	PengalamanKerjaPutRequest,
	PengalamanKerjaQuery,
	PengalamanLampiranPostRequest,
	ProfilKeluargaDetail,
	ProfilKeluargaLampiranPostRequest,
	ProfilKeluargaPostRequest,
	ProfilKeluargaPutRequest,
	ProfilKeluargaQuery,
	SavedResultLong,
	SavedResultString,
	SingleResultBiodataDashboardResponse,
	SingleResultBiodataDetail,
	SingleResultKartuIdentitasDetail,
	SingleResultKeahlianDetail,
	SingleResultLampiranProfilQuery,
	SingleResultPelatihanDetail,
	SingleResultPendidikanQuery,
	SingleResultPengalamanKerjaDetail,
	SingleResultProfilKeluargaDetail,
	SortObject,
} from "../_shared";
