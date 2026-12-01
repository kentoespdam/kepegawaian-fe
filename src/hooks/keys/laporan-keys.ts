export interface LaporanSoParams {
	maxLevel?: number;
	format?: "flat" | "tree";
}

export interface LaporanStatistikParams {
	tahun?: number;
	bulan?: number;
}

export const laporanKeys = {
	all: ["laporan"] as const,
	mutasi: (params: { fromDate: string; toDate: string; jenisMutasi?: string }) =>
		[...laporanKeys.all, "mutasi", params] as const,
	kontrak: (filter: string) => [...laporanKeys.all, "kontrak", filter] as const,
	lta: (filter: string) => [...laporanKeys.all, "lepas-tanggungan-anak", filter] as const,
	duk: () => [...laporanKeys.all, "duk"] as const,
	dnp: () => [...laporanKeys.all, "dnp"] as const,
	so: (params?: LaporanSoParams) => [...laporanKeys.all, "so", params] as const,
	statistik: (option: string, params?: LaporanStatistikParams) =>
		[...laporanKeys.all, "statistik", option, params ?? null] as const,
};
