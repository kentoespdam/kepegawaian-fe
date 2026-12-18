"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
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

	const { data, isLoading, isError, error } = useLaporanStatistik(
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
		<div className="flex flex-col gap-5">
			<header className="flex flex-col justify-between gap-4 border-b pb-4 lg:flex-row lg:items-center">
				<h1 className="text-xl font-semibold tracking-tight text-foreground">Laporan Statistik Pegawai</h1>

				<div className="flex w-full flex-col gap-2 text-sm sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5">
					<label htmlFor="jenis-laporan" className="text-xs font-medium text-muted-foreground">
						Jenis Laporan:
					</label>
					<select
						id="jenis-laporan"
						value={option}
						onChange={(e) => updateParams({ option: e.target.value as StatistikOption })}
						className="h-11 w-full rounded-md border border-input bg-card px-3 text-sm text-foreground shadow-xs focus:outline-none focus:ring-2 focus:ring-ring sm:w-auto"
					>
						{STATISTIK_OPTIONS.map((opt) => (
							<option key={opt.value} value={opt.value}>
								{opt.label}
							</option>
						))}
					</select>

					{option === "pendidikan2" ? (
						<>
							<select
								aria-label="Bulan"
								value={bulan}
								onChange={(e) => updateParams({ bulan: Number(e.target.value) })}
								className="h-11 w-full rounded-md border border-input bg-card px-2.5 text-sm text-foreground shadow-xs focus:outline-none focus:ring-2 focus:ring-ring sm:w-auto"
							>
								{BULAN_NAMES.map((name, idx) => (
									<option key={name} value={idx + 1}>
										{name}
									</option>
								))}
							</select>
							<input
								type="number"
								aria-label="Tahun"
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
								className="h-11 w-full rounded-md border border-input bg-card px-2.5 text-sm text-foreground shadow-xs focus:outline-none focus:ring-2 focus:ring-ring sm:w-24"
							/>
						</>
					) : null}
				</div>
			</header>

			<div className="text-center">
				<h2 className="text-sm font-bold tracking-wide text-foreground md:text-base">{activeMeta.reportTitle}</h2>
				<p className="text-xs font-medium text-muted-foreground">BULAN: {periodeLabel}</p>
			</div>

			{isLoading ? (
				<div className="flex h-72 items-center justify-center rounded-xl border bg-card text-sm text-muted-foreground">
					Memuat data statistik pegawai...
				</div>
			) : isError ? (
				<div className="rounded-xl border border-destructive/40 bg-destructive/5 p-6 text-center text-sm text-destructive">
					Gagal memuat data statistik: {error instanceof Error ? error.message : "Terjadi kesalahan"}
				</div>
			) : !data ? null : option === "umur" ? (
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
		<div className="flex flex-col gap-6 rounded-xl border bg-card p-5">
			<div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
				<div className="lg:col-span-7">
					<StatistikBarChart items={items} />
				</div>
				<div className="lg:col-span-5">
					<StatistikTable
						items={items}
						categoryHeader={categoryHeaderMap[option]}
						showGenderColumns={option === "golongan"}
					/>
				</div>
			</div>

			<div className="border-t pt-5">
				<StatistikPieChart items={items} title={`Komposisi Pegawai Berdasarkan ${categoryHeaderMap[option]}`} />
			</div>
		</div>
	);
}
