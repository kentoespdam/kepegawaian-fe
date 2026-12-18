"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { LaporanFilterField, LaporanPageHeader, LaporanTableState } from "@/components/laporan/laporan-ui";
import { StatistikBarChart } from "@/components/laporan/statistik/statistik-bar-chart";
import { StatistikPendidikan2View } from "@/components/laporan/statistik/statistik-pendidikan2-view";
import { StatistikPieChart } from "@/components/laporan/statistik/statistik-pie-chart";
import { StatistikTable } from "@/components/laporan/statistik/statistik-table";
import { StatistikUmurView } from "@/components/laporan/statistik/statistik-umur-view";
import { normalizeStandardStatistik } from "@/components/laporan/statistik/types";
import { useLaporanStatistik } from "@/hooks/laporan/useLaporanStatistik";
import { STATISTIK_OPTIONS, type StatistikOption } from "@/lib/api/laporan/statistik";
import type { StatistikPendidikan2Response, StatistikUmurCombinedResponse } from "@/types/laporan/kepegawaian";

const BULAN_NAMES = [
	"JANUARI",
	"FEBRUARI",
	"MARET",
	"APRIL",
	"MEI",
	"JUNI",
	"JULI",
	"AGUSTUS",
	"SEPTEMBER",
	"OKTOBER",
	"NOVEMBER",
	"DESEMBER",
];

interface FilterState {
	option: StatistikOption;
	tahun: number;
	bulan: number;
}

export function StatistikPageClient() {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	const now = new Date();
	const defaultTahun = now.getFullYear();
	const defaultBulan = now.getMonth() + 1;

	const rawOption = searchParams.get("option");
	const option: StatistikOption = STATISTIK_OPTIONS.some((item) => item.value === rawOption)
		? (rawOption as StatistikOption)
		: "golongan";

	const rawTahun = Number(searchParams.get("tahun"));
	const tahun = Number.isInteger(rawTahun) && rawTahun >= 2000 && rawTahun <= 2100 ? rawTahun : defaultTahun;

	const rawBulan = Number(searchParams.get("bulan"));
	const bulan = Number.isInteger(rawBulan) && rawBulan >= 1 && rawBulan <= 12 ? rawBulan : defaultBulan;

	const { data, isLoading, isError, error, refetch } = useLaporanStatistik(
		option,
		option === "pendidikan2" ? { tahun, bulan } : undefined,
	);

	const activeMeta = STATISTIK_OPTIONS.find((item) => item.value === option) ?? STATISTIK_OPTIONS[0];
	const periodeLabel = `${BULAN_NAMES[(bulan - 1) % 12]} ${tahun}`;

	function updateParams(updates: Partial<FilterState>) {
		const nextOption = updates.option ?? option;
		const nextTahun = updates.tahun ?? tahun;
		const nextBulan = updates.bulan ?? bulan;
		const params = new URLSearchParams(searchParams.toString());
		params.set("option", nextOption);
		if (nextOption === "pendidikan2") {
			params.set("tahun", String(nextTahun));
			params.set("bulan", String(nextBulan));
		} else {
			params.delete("tahun");
			params.delete("bulan");
		}
		router.replace(`${pathname}?${params.toString()}`, { scroll: false });
	}

	return (
		<div className="min-w-0 space-y-5">
			<LaporanPageHeader
				title="Laporan Statistik Pegawai"
				actions={
					<>
						<LaporanFilterField
							id="jenis-laporan"
							label="Jenis Laporan"
							value={option}
							onChange={(value) => updateParams({ option: value as StatistikOption })}
							options={STATISTIK_OPTIONS}
							controlClassName="sm:min-w-56"
						/>
						{option === "pendidikan2" ? (
							<>
								<LaporanFilterField
									id="bulan-laporan"
									label="Bulan"
									value={bulan}
									onChange={(value) => updateParams({ bulan: Number(value) })}
									options={BULAN_NAMES.map((name, idx) => ({ value: String(idx + 1), label: name }))}
									controlClassName="sm:min-w-36"
								/>
								<div className="flex min-w-0 flex-col gap-1.5">
									<label htmlFor="tahun-laporan" className="text-sm font-medium text-foreground">
										Tahun
									</label>
									<input
										id="tahun-laporan"
										type="number"
										min={2000}
										max={2100}
										defaultValue={tahun}
										key={tahun}
										onChange={(e) => {
											const val = Number(e.target.value);
											if (Number.isInteger(val) && val >= 2000 && val <= 2100) {
												updateParams({ tahun: val });
											}
										}}
										className="h-11 w-full rounded-md border border-input bg-card px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-28"
									/>
								</div>
							</>
						) : null}
					</>
				}
			/>

			<div className="min-w-0 space-y-1 text-left">
				<h2 className="text-base font-semibold tracking-wide text-foreground">{activeMeta.reportTitle}</h2>
				<p className="text-xs font-medium text-muted-foreground">BULAN: {periodeLabel}</p>
			</div>

			{isLoading ? (
				<LaporanTableState variant="loading" message="Memuat data statistik pegawai..." />
			) : isError ? (
				<LaporanTableState
					variant="error"
					message={`Gagal memuat data statistik: ${error instanceof Error ? error.message : "Terjadi kesalahan"}`}
					onRetry={() => refetch()}
				/>
			) : !data ? (
				<LaporanTableState variant="empty" message="Data statistik pegawai tidak tersedia untuk pilihan ini." />
			) : option === "umur" ? (
				<StatistikUmurView data={data as StatistikUmurCombinedResponse} />
			) : option === "pendidikan2" ? (
				<StatistikPendidikan2View data={data as StatistikPendidikan2Response[]} tahun={tahun} bulan={bulan} />
			) : (
				<StandardStatistikSection option={option} data={data as unknown[]} />
			)}
		</div>
	);
}

function StandardStatistikSection({
	option,
	data,
}: {
	option: Exclude<StatistikOption, "umur" | "pendidikan2">;
	data: unknown[];
}) {
	const items = normalizeStandardStatistik(option, data);
	const categoryHeaderMap: Record<typeof option, string> = {
		golongan: "PANGKAT",
		agama: "AGAMA",
		jenis_kelamin: "JENIS KELAMIN",
		status_pegawai: "STATUS PEGAWAI",
		pendidikan1: "PENDIDIKAN",
		gelar_akademik: "GELAR AKADEMIK",
	};

	return (
		<div className="flex min-w-0 flex-col gap-4 rounded-lg border border-border bg-card p-4 sm:gap-5 sm:p-5">
			<div className="grid min-w-0 grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-12">
				<div className="min-w-0 xl:col-span-7">
					<StatistikBarChart items={items} />
				</div>
				<div className="min-w-0 xl:col-span-5">
					<StatistikTable
						items={items}
						categoryHeader={categoryHeaderMap[option]}
						showGenderColumns={option === "golongan"}
					/>
				</div>
			</div>

			<div className="border-t border-border pt-4 sm:pt-5">
				<StatistikPieChart items={items} title={`Komposisi Pegawai Berdasarkan ${categoryHeaderMap[option]}`} />
			</div>
		</div>
	);
}
