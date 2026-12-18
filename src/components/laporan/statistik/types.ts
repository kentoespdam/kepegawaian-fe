import type { StatistikOption } from "@/lib/api/laporan/statistik";
import type {
	StatistikAgamaResponse,
	StatistikGelarResponse,
	StatistikGolonganResponse,
	StatistikJenisKelaminResponse,
	StatistikPendidikan1Response,
	StatistikStatusPegawaiResponse,
	StatistikUmurRangeResponse,
	StatistikUmurResponse,
} from "@/types/laporan/kepegawaian";

export interface StatistikChartItem {
	id: string;
	label: string;
	shortLabel?: string;
	lakiLaki?: number;
	perempuan?: number;
	total: number;
	persen: number;
}

export const CHART_COLORS = [
	"var(--chart-1)",
	"var(--chart-2)",
	"var(--chart-3)",
	"var(--chart-4)",
	"var(--chart-5)",
	"var(--chart-6)",
	"var(--chart-7)",
	"var(--chart-8)",
	"var(--chart-9)",
	"var(--chart-10)",
	"var(--chart-11)",
	"var(--chart-12)",
];

export function formatPersen(value: number): string {
	return `${value.toFixed(1)}%`;
}

export function normalizeStandardStatistik(
	option: Exclude<StatistikOption, "umur" | "pendidikan2">,
	data: unknown[],
): StatistikChartItem[] {
	switch (option) {
		case "golongan":
			return (data as StatistikGolonganResponse[]).map((row, idx) => {
				const gol = row.golongan ?? "--";
				const pangkat = row.pangkat ?? "--";
				return {
					id: `${gol}-${idx}`,
					label: `${gol} - ${pangkat}`,
					shortLabel: gol,
					lakiLaki: row.jmlL ?? 0,
					perempuan: row.jmlP ?? 0,
					total: row.total ?? 0,
					persen: row.persen ?? 0,
				};
			});
		case "agama":
			return (data as StatistikAgamaResponse[]).map((row, idx) => ({
				id: `agama-${idx}`,
				label: row.agama ?? "Tidak Diketahui",
				total: row.total ?? 0,
				persen: row.persen ?? 0,
			}));
		case "jenis_kelamin":
			return (data as StatistikJenisKelaminResponse[]).map((row, idx) => ({
				id: `jk-${idx}`,
				label: row.jenisKelamin ?? "Tidak Diketahui",
				total: row.total ?? 0,
				persen: row.persen ?? 0,
			}));
		case "status_pegawai":
			return (data as StatistikStatusPegawaiResponse[]).map((row, idx) => ({
				id: `status-${idx}`,
				label: row.statusPegawai ?? "Tidak Diketahui",
				total: row.total ?? 0,
				persen: row.persen ?? 0,
			}));
		case "pendidikan1":
			return (data as StatistikPendidikan1Response[]).map((row, idx) => ({
				id: `pend1-${idx}`,
				label: row.nama ?? "Tidak Diketahui",
				total: row.total ?? 0,
				persen: row.persen ?? 0,
			}));
		case "gelar_akademik":
			return (data as StatistikGelarResponse[]).map((row, idx) => ({
				id: `gelar-${idx}`,
				label: [row.jenjang, row.gelar].filter(Boolean).join(" - ") || "Tanpa Gelar",
				shortLabel: row.jenjang ?? undefined,
				total: row.total ?? 0,
				persen: row.persen ?? 0,
			}));
	}
}

export function normalizeUmurItems(rows: StatistikUmurResponse[]): StatistikChartItem[] {
	return rows.map((row, idx) => ({
		id: `umur-${idx}`,
		label: row.umur !== undefined ? `${row.umur} Tahun` : "Tidak Diketahui",
		total: row.total ?? 0,
		persen: row.persen ?? 0,
	}));
}

export function normalizeUmurRangeItems(rows: StatistikUmurRangeResponse[]): StatistikChartItem[] {
	return rows.map((row, idx) => ({
		id: `range-${idx}`,
		label: row.range ?? "Tidak Diketahui",
		total: row.total ?? 0,
		persen: row.persen ?? 0,
	}));
}
