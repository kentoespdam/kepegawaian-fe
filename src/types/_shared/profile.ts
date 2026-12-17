/**
 * shared/profile — profile request & query types
 *
 * DIGENERATE OTOMATIS oleh docs/api/extract-types.js.
 * JANGAN diedit manual — jalankan ulang script bila spec berubah.
 *
 * Sumber: docs/api/{modul}/api.json
 */

import type { Envelope, Page, PageEnvelope } from "./api";
import type {
	Agama,
	GolonganDarah,
	HubunganKeluarga,
	JenisKelamin,
	JenisProfilUpdate,
	StatusKawin,
	StatusPendidikanKeluarga,
	TingkatKemampuan,
} from "./enums";

import type { JenisKeahlianResponse, JenjangPendidikanResponse, LampiranRow } from "./master";

export interface PengalamanKerjaDetail {
	id?: number; // int64
	biodataId?: string;
	biodataNik?: string;
	biodataNama?: string;
	namaPerusahaan?: string;
	typePerusahaan?: string;
	jabatan?: string;
	lokasi?: string;
	tahunMasuk?: number; // int32
	tahunKeluar?: number; // int32
	notes?: string;
	changedStatus?: string; // byte
	lampiran?: LampiranRow[];
}

export type SingleResultPengalamanKerjaDetail = Envelope<PengalamanKerjaDetail>;

export interface PengalamanKerjaPutRequest {
	biodataId: string; // minLength 1
	namaPerusahaan: string; // minLength 1
	typePerusahaan?: string;
	jabatan?: string;
	lokasi?: string;
	tahunMasuk?: number; // int32
	tahunKeluar?: number; // int32
	notes?: string;
}

export interface PendidikanQuery {
	id?: number; // int64
	biodataId?: string;
	biodataNik?: string;
	biodataNama?: string;
	jenjangId?: number; // int64
	jenjangPendidikan?: JenjangPendidikanResponse;
	gelarDepan?: string;
	gelarBelakang?: string;
	jurusan?: string;
	institusi?: string;
	kota?: string;
	tahunMasuk?: number; // int32
	isLulus?: boolean;
	tahunLulus?: number; // int32
	gpa?: number; // double
	isLatest?: boolean;
	disetujui?: boolean;
	tanggalPengajuan?: string; // date-time
	tanggalDisetujui?: string; // date-time
	disetujuiOleh?: string;
	changedStatus?: string; // byte
}

export type SingleResultPendidikanQuery = Envelope<PendidikanQuery>;

export interface PendidikanPutRequest {
	biodataId: string; // minLength 1
	jenjangPendidikanId?: number; // int64, min 1
	gelarDepan?: string;
	gelarBelakang?: string;
	jurusan?: string;
	institusi: string; // minLength 1
	kota?: string;
	tahunMasuk?: number; // int32
	isLulus?: boolean;
	tahunLulus?: number; // int32
	gpa?: number; // double
	isLatest?: boolean;
}

export interface PelatihanDetail {
	id?: number; // int64
	biodataId?: string;
	biodataNik?: string;
	biodataNama?: string;
	jenisPelatihanId?: number; // int64
	jenisPelatihanNama?: string;
	nama?: string;
	lembaga?: string;
	tanggalMulai?: string; // date
	tanggalSelesai?: string; // date
	lulus?: boolean;
	nilai?: string;
	ikatanDinas?: boolean;
	tanggalAkhirIkatan?: string; // date
	notes?: string;
	changedStatus?: string; // byte
	lampiran?: LampiranRow[];
}

export type SingleResultPelatihanDetail = Envelope<PelatihanDetail>;

export interface PelatihanPutRequest {
	biodataId: string; // minLength 1
	jenisPelatihanId?: number; // int64, min 1
	nama: string; // minLength 1
	lembaga: string; // minLength 1
	tanggalMulai: string; // date
	tanggalSelesai: string; // date
	lulus?: boolean;
	nilai: string; // minLength 1
	ikatanDinas?: boolean;
	tanggalAkhirIkatan?: string; // date
	notes?: string;
}

export interface ProfilKeluargaQuery {
	id?: number; // int64
	biodataId?: string;
	biodataNik?: string;
	biodataNama?: string;
	nik?: string;
	nama?: string;
	jenisKelamin?: string;
	agama?: string;
	hubunganKeluarga?: string;
	tempatLahir?: string;
	tanggalLahir?: string; // date
	tanggungan?: boolean;
	pendidikanId?: number; // int64
	jenjangPendidikan?: JenjangPendidikanResponse;
	statusPendidikan?: string;
	statusKawin?: boolean;
	notes?: string;
	version?: number; // int32
	isDeleted?: boolean;
	changedStatus?: boolean;
}

export interface ProfilKeluargaDetail {
	query?: ProfilKeluargaQuery;
	lampiran?: LampiranRow[];
}

export type SingleResultProfilKeluargaDetail = Envelope<ProfilKeluargaDetail>;

export interface ProfilKeluargaPutRequest {
	biodataId: string; // minLength 1
	nik?: string;
	nama: string; // minLength 1
	jenisKelamin: JenisKelamin;
	agama: Agama;
	hubunganKeluarga: HubunganKeluarga;
	tempatLahir: string; // minLength 1
	tanggalLahir: string; // date
	tanggungan: boolean;
	pendidikanId?: number; // int64
	statusPendidikan?: StatusPendidikanKeluarga;
	statusKawin: boolean;
	notes?: string;
}

export interface KeahlianQuery {
	id?: number; // int64
	biodataId?: string;
	biodataNik?: string;
	biodataNama?: string;
	jenisKeahlian?: JenisKeahlianResponse;
	kualifikasi?: string;
	sertifikasi?: boolean;
	institusi?: string;
	tahun?: number; // int32
	masaBerlaku?: string;
	disetujui?: boolean;
	tanggalPengajuan?: string; // date-time
	tanggalDisetujui?: string; // date-time
	disetujuiOleh?: string;
	changedStatus?: string; // byte
}

export interface KeahlianDetail {
	query?: KeahlianQuery;
	lampiran?: LampiranRow[];
}

export type SingleResultKeahlianDetail = Envelope<KeahlianDetail>;

export interface KeahlianPutRequest {
	biodataId: string; // minLength 1
	keahlianId?: number; // int64, min 1
	kualifikasi: TingkatKemampuan;
	sertifikasi?: boolean;
	institusi: string; // minLength 1
	tahun?: number; // int32, min 1970
	masaBerlaku?: string;
}

export interface KartuIdentitasDetail {
	id?: number; // int64
	biodataId?: string;
	biodataNik?: string;
	biodataNama?: string;
	jenisKartuId?: number; // int64
	jenisKartuNama?: string;
	nomorKartu?: string;
	tanggalExpired?: string; // date
	tanggalTerima?: string; // date
	notes?: string;
	changedStatus?: string; // byte
	lampiran?: LampiranRow[];
}

export type SingleResultKartuIdentitasDetail = Envelope<KartuIdentitasDetail>;

export interface KartuIdentitasPutRequest {
	nik: string; // minLength 1
	jenisKartuId?: number; // int64, min 1
	nomorKartu: string; // minLength 1
	tanggalExpired?: string; // date
	tanggalTerima?: string; // date
	notes?: string;
}

export interface PengalamanKerjaQuery {
	id?: number; // int64
	biodataId?: string;
	biodataNik?: string;
	biodataNama?: string;
	namaPerusahaan?: string;
	typePerusahaan?: string;
	jabatan?: string;
	lokasi?: string;
	tahunMasuk?: number; // int32
	tahunKeluar?: number; // int32
	notes?: string;
	changedStatus?: string; // byte
}

export type PagePengalamanKerjaQuery = Page<PengalamanKerjaQuery>;

export type PageResultPagePengalamanKerjaQuery = PageEnvelope<PengalamanKerjaQuery>;

export interface PengalamanKerjaPostRequest {
	biodataId: string; // minLength 1
	namaPerusahaan: string; // minLength 1
	typePerusahaan?: string;
	jabatan?: string;
	lokasi?: string;
	tahunMasuk?: number; // int32
	tahunKeluar?: number; // int32
	notes?: string;
}

export interface PengalamanLampiranPostRequest {
	ref?: JenisProfilUpdate;
	refId?: number; // int64, min 1
	fileName: string; // binary
	notes?: string;
}

export type PagePendidikanQuery = Page<PendidikanQuery>;

export type PageResultPagePendidikanQuery = PageEnvelope<PendidikanQuery>;

export interface PendidikanPostRequest {
	biodataId: string; // minLength 1
	jenjangPendidikanId?: number; // int64, min 1
	gelarDepan?: string;
	gelarBelakang?: string;
	jurusan?: string;
	institusi: string; // minLength 1
	kota?: string;
	tahunMasuk?: number; // int32
	isLulus?: boolean;
	tahunLulus?: number; // int32
	gpa?: number; // double
	isLatest?: boolean;
}

export interface PendidikanLampiranPostRequest {
	ref?: JenisProfilUpdate;
	refId?: number; // int64, min 1
	fileName: string; // binary
	notes?: string;
}

export interface PelatihanQuery {
	id?: number; // int64
	biodataId?: string;
	biodataNik?: string;
	biodataNama?: string;
	jenisPelatihanId?: number; // int64
	jenisPelatihanNama?: string;
	nama?: string;
	lembaga?: string;
	tanggalMulai?: string; // date
	tanggalSelesai?: string; // date
	lulus?: boolean;
	nilai?: string;
	ikatanDinas?: boolean;
	tanggalAkhirIkatan?: string; // date
	notes?: string;
	changedStatus?: string; // byte
}

export type PagePelatihanQuery = Page<PelatihanQuery>;

export type PageResultPagePelatihanQuery = PageEnvelope<PelatihanQuery>;

export interface PelatihanPostRequest {
	biodataId: string; // minLength 1
	jenisPelatihanId?: number; // int64, min 1
	nama: string; // minLength 1
	lembaga: string; // minLength 1
	tanggalMulai: string; // date
	tanggalSelesai: string; // date
	lulus?: boolean;
	nilai: string; // minLength 1
	ikatanDinas?: boolean;
	tanggalAkhirIkatan?: string; // date
	notes?: string;
}

export interface PelatihanLampiranPostRequest {
	ref?: JenisProfilUpdate;
	refId?: number; // int64, min 1
	fileName: string; // binary
	notes?: string;
}

export type PageProfilKeluargaQuery = Page<ProfilKeluargaQuery>;

export type PageResultPageProfilKeluargaQuery = PageEnvelope<ProfilKeluargaQuery>;

export interface ProfilKeluargaPostRequest {
	biodataId: string; // minLength 1
	nik?: string;
	nama: string; // minLength 1
	jenisKelamin: JenisKelamin;
	agama: Agama;
	hubunganKeluarga: HubunganKeluarga;
	tempatLahir: string; // minLength 1
	tanggalLahir: string; // date
	tanggungan: boolean;
	pendidikanId?: number; // int64
	statusPendidikan?: StatusPendidikanKeluarga;
	statusKawin: boolean;
	notes?: string;
}

export interface ProfilKeluargaLampiranPostRequest {
	ref?: JenisProfilUpdate;
	refId?: number; // int64, min 1
	fileName: string; // binary
	notes?: string;
}

export type PageKeahlianQuery = Page<KeahlianQuery>;

export type PageResultPageKeahlianQuery = PageEnvelope<KeahlianQuery>;

export interface KeahlianPostRequest {
	biodataId: string; // minLength 1
	keahlianId?: number; // int64, min 1
	kualifikasi: TingkatKemampuan;
	sertifikasi?: boolean;
	institusi: string; // minLength 1
	tahun?: number; // int32, min 1970
	masaBerlaku?: string;
}

export interface KeahlianLampiranPostRequest {
	ref?: JenisProfilUpdate;
	refId?: number; // int64, min 1
	fileName: string; // binary
	notes?: string;
}

export interface KartuIdentitasQuery {
	id?: number; // int64
	biodataId?: string;
	biodataNik?: string;
	biodataNama?: string;
	jenisKartuId?: number; // int64
	jenisKartuNama?: string;
	nomorKartu?: string;
	tanggalExpired?: string; // date
	tanggalTerima?: string; // date
	notes?: string;
	changedStatus?: string; // byte
}

export type PageKartuIdentitasQuery = Page<KartuIdentitasQuery>;

export type PageResultPageKartuIdentitasQuery = PageEnvelope<KartuIdentitasQuery>;

export interface KartuIdentitasPostRequest {
	nik: string; // minLength 1
	jenisKartuId?: number; // int64, min 1
	nomorKartu: string; // minLength 1
	tanggalExpired?: string; // date
	tanggalTerima?: string; // date
	notes?: string;
}

export interface KartuIdentitasLampiranPostRequest {
	ref?: JenisProfilUpdate;
	refId?: number; // int64, min 1
	fileName: string; // binary
	notes?: string;
}

export interface LampiranProfilQuery {
	id?: number; // int64
	ref?: JenisProfilUpdate;
	refId?: number; // int64
	fileName?: string;
	mimeType?: string;
	notes?: string;
	disetujui?: boolean;
	disetujuiOleh?: string;
	tanggalDisetujui?: string; // date-time
}

export type ListResultLampiranProfilQuery = Envelope<LampiranProfilQuery[]>;

export type SingleResultLampiranProfilQuery = Envelope<LampiranProfilQuery>;

export interface BiodataQuery {
	nik?: string;
	nama?: string;
	jenisKelamin?: JenisKelamin;
	tempatLahir?: string;
	tanggalLahir?: string; // date
	alamat?: string;
	telp?: string;
	agama?: Agama;
	ibuKandung?: string;
	pendidikanTerakhirId?: number; // int64
	pendidikanTerakhir?: JenjangPendidikanResponse;
	golonganDarah?: GolonganDarah;
	statusKawin?: StatusKawin;
	fotoProfil?: string;
	notes?: string;
	isPegawai?: boolean;
}

export type PageBiodataQuery = Page<BiodataQuery>;

export type PageResultPageBiodataQuery = PageEnvelope<BiodataQuery>;

export interface BiodataDetail {
	nik?: string;
	nama?: string;
	jenisKelamin?: JenisKelamin;
	tempatLahir?: string;
	tanggalLahir?: string; // date
	alamat?: string;
	telp?: string;
	agama?: Agama;
	ibuKandung?: string;
	pendidikanTerakhirId?: number; // int64
	golonganDarah?: GolonganDarah;
	statusKawin?: StatusKawin;
	fotoProfil?: string;
	notes?: string;
	isPegawai?: boolean;
	pendidikan?: PendidikanQuery[];
	kartuIdentitas?: KartuIdentitasQuery[];
}

export type SingleResultBiodataDetail = Envelope<BiodataDetail>;

export interface PendidikanDashboard {
	tingkat?: string;
	jurusan?: string;
	institusi?: string;
	tahunLulus?: number; // int32
}

export interface BiodataDashboardResponse {
	nik?: string;
	nama?: string;
	jenisKelamin?: string;
	tempatLahir?: string;
	tanggalLahir?: string; // date
	agama?: string;
	statusKawin?: string;
	alamat?: string;
	noTelp?: string;
	email?: string;
	kodePajak?: string;
	ibuKandung?: string;
	detailPendidikanTerakhir?: PendidikanDashboard;
	changedStatus?: boolean;
}

export type SingleResultBiodataDashboardResponse = Envelope<BiodataDashboardResponse>;

export type ListResultBiodataQuery = Envelope<BiodataQuery[]>;
