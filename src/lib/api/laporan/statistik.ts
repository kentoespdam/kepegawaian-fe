import { handle } from "@/lib/api/client";
import type {
	StatistikAgamaResponse,
	StatistikGelarResponse,
	StatistikGolonganResponse,
	StatistikJenisKelaminResponse,
	StatistikPendidikan1Response,
	StatistikPendidikan2Response,
	StatistikStatusPegawaiResponse,
	StatistikUmurCombinedResponse,
} from "@/types/laporan/kepegawaian";

export type StatistikOption =
	| "golongan"
	| "agama"
	| "jenis_kelamin"
	| "status_pegawai"
	| "pendidikan1"
	| "gelar_akademik"
	| "umur"
	| "pendidikan2";

export interface StatistikOptionMeta {
	value: StatistikOption;
	label: string;
	reportTitle: string;
	requiresPeriod?: boolean;
}

export const STATISTIK_OPTIONS: StatistikOptionMeta[] = [
	{
		value: "golongan",
		label: "Statistik Berdasarkan Pangkat / Golongan",
		reportTitle: "STATISTIK PEGAWAI BERDASARKAN PANGKAT DAN GOLONGAN",
	},
	{
		value: "agama",
		label: "Statistik Berdasarkan Agama",
		reportTitle: "STATISTIK PEGAWAI BERDASARKAN AGAMA",
	},
	{
		value: "jenis_kelamin",
		label: "Statistik Berdasarkan Jenis Kelamin",
		reportTitle: "STATISTIK PEGAWAI BERDASARKAN JENIS KELAMIN",
	},
	{
		value: "status_pegawai",
		label: "Statistik Berdasarkan Status Pegawai",
		reportTitle: "STATISTIK PEGAWAI BERDASARKAN STATUS PEGAWAI",
	},
	{
		value: "pendidikan1",
		label: "Statistik Berdasarkan Pendidikan",
		reportTitle: "STATISTIK PEGAWAI BERDASARKAN PENDIDIKAN",
	},
	{
		value: "gelar_akademik",
		label: "Statistik Berdasarkan Gelar Akademik",
		reportTitle: "STATISTIK PEGAWAI BERDASARKAN GELAR AKADEMIK",
	},
	{
		value: "umur",
		label: "Statistik Berdasarkan Umur",
		reportTitle: "STATISTIK PEGAWAI BERDASARKAN UMUR",
	},
	{
		value: "pendidikan2",
		label: "Statistik Pendidikan (Tabel Silang)",
		reportTitle: "STATISTIK PENDIDIKAN PEGAWAI",
		requiresPeriod: true,
	},
];

export type StatistikDataMap = {
	golongan: StatistikGolonganResponse[];
	agama: StatistikAgamaResponse[];
	jenis_kelamin: StatistikJenisKelaminResponse[];
	status_pegawai: StatistikStatusPegawaiResponse[];
	pendidikan1: StatistikPendidikan1Response[];
	gelar_akademik: StatistikGelarResponse[];
	umur: StatistikUmurCombinedResponse;
	pendidikan2: StatistikPendidikan2Response[];
};

export interface StatistikFetchParams {
	tahun?: number;
	bulan?: number;
}

const BASE_PATH = "/api/proxy/laporan/kepegawaian/statistik";

export async function getLaporanStatistik<K extends StatistikOption>(
	option: K,
	params?: StatistikFetchParams,
): Promise<StatistikDataMap[K]> {
	const url =
		option === "pendidikan2" ? `${BASE_PATH}/pendidikan2/${params?.tahun}/${params?.bulan}` : `${BASE_PATH}/${option}`;

	const res = await fetch(url, { cache: "no-store" });
	return handle<StatistikDataMap[K]>(res);
}

export async function exportStatistikPendidikan2Excel(tahun: number, bulan: number): Promise<void> {
	const res = await fetch(`${BASE_PATH}/pendidikan2/excel/${tahun}/${bulan}`);
	if (!res.ok) {
		throw new Error(`Gagal mengunduh Excel (${res.status})`);
	}
	const blob = await res.blob();
	const url = URL.createObjectURL(blob);
	const link = document.createElement("a");
	link.href = url;
	link.download = `statistik-pendidikan-${tahun}-${String(bulan).padStart(2, "0")}.xlsx`;
	document.body.appendChild(link);
	link.click();
	link.remove();
	URL.revokeObjectURL(url);
}
