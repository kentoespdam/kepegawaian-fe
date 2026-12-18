"use client";

import { FileDown } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button, buttonVariants } from "@/components/ui/button";
import type { KenaikanBerkalaFilter, KenaikanBerkalaJenisSk } from "@/hooks/keys/laporan-keys";
import { useLaporanKenaikanBerkala } from "@/hooks/laporan/useLaporanKenaikanBerkala";
import { formatDate } from "@/lib/date";
import type { KenaikanBerkalaResponse } from "@/types/laporan/kepegawaian";

const PERIOD_FILTERS: { value: KenaikanBerkalaFilter; label: string; monthOffset?: number }[] = [
	{ value: "BULAN_INI", label: "Bulan ini", monthOffset: 0 },
	{ value: "GTE_1", label: "1 bulan lagi", monthOffset: 1 },
	{ value: "GTE_2", label: "2 bulan lagi", monthOffset: 2 },
	{ value: "TAHUN_INI", label: "Tahun ini" },
];

const JENIS_SK_OPTIONS: { value: KenaikanBerkalaJenisSk; label: string }[] = [
	{ value: "SK_KENAIKAN_GAJI_BERKALA", label: "Kenaikan Gaji Berkala" },
	{ value: "SK_KENAIKAN_PANGKAT_GOLONGAN", label: "Kenaikan Pangkat" },
];

const COLUMN_NUMBERS: { label: number; colSpan?: number }[] = [
	{ label: 1 },
	{ label: 2 },
	{ label: 3 },
	{ label: 4 },
	{ label: 5 },
	{ label: 6 },
	{ label: 7 },
	{ label: 8 },
	{ label: 9, colSpan: 2 },
	{ label: 10 },
	{ label: 11, colSpan: 2 },
	{ label: 12 },
	{ label: 13 },
	{ label: 14 },
];

function isPeriodFilter(value: string | null): value is KenaikanBerkalaFilter {
	return PERIOD_FILTERS.some((item) => item.value === value);
}

function isJenisSk(value: string | null): value is KenaikanBerkalaJenisSk {
	return JENIS_SK_OPTIONS.some((item) => item.value === value);
}

function formatPeriodSubtitle(filter: KenaikanBerkalaFilter) {
	const date = new Date();
	if (filter === "TAHUN_INI") {
		return `TAHUN: ${date.getFullYear()}`;
	}
	const offset = PERIOD_FILTERS.find((item) => item.value === filter)?.monthOffset ?? 0;
	date.setDate(1);
	date.setMonth(date.getMonth() + offset);
	return `BULAN: ${new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" }).format(date).toUpperCase()}`;
}

function formatOptionalDate(value?: string) {
	if (!value) return "—";
	const formatted = formatDate(value);
	return formatted === "-" ? "—" : formatted;
}

function formatBirthInfo(tempatLahir?: string, tanggalLahir?: string) {
	const dateText = tanggalLahir ? formatDate(tanggalLahir) : "-";
	const validDate = dateText !== "-" ? dateText : "";
	const place = tempatLahir?.trim() ?? "";

	if (place && validDate) return `${place}, ${validDate}`;
	if (place) return place;
	if (validDate) return validDate;
	return "—";
}

function KenaikanBerkalaRows({ rows }: { rows: KenaikanBerkalaResponse[] }) {
	if (rows.length === 0) {
		return (
			<tr>
				<td colSpan={16} className="px-4 py-8 text-center text-sm text-muted-foreground">
					Tidak ada pegawai yang dijadwalkan naik berkala pada periode dan jenis SK ini.
				</td>
			</tr>
		);
	}

	return rows.map((row, index) => (
		<tr
			key={row.id ?? `${row.nipam ?? "pegawai"}-${row.nomorSk ?? index}`}
			className="min-h-11 even:bg-muted/40 hover:bg-accent/60"
		>
			<td className="border-b border-border px-3 py-3 text-center text-sm tabular-nums">{index + 1}</td>
			<td className="border-b border-border px-3 py-3 text-sm font-medium whitespace-nowrap">{row.nama || "—"}</td>
			<td className="border-b border-border px-3 py-3 text-sm tabular-nums whitespace-nowrap">{row.nipam || "—"}</td>
			<td className="border-b border-border px-3 py-3 text-sm whitespace-nowrap">{row.namaJabatan || "—"}</td>
			<td className="border-b border-border px-3 py-3 text-sm tabular-nums whitespace-nowrap">
				{formatOptionalDate(row.tmtJabatan)}
			</td>
			<td className="border-b border-border px-3 py-3 text-sm whitespace-nowrap">{row.pangkat || "—"}</td>
			<td className="border-b border-border px-3 py-3 text-center text-sm whitespace-nowrap">{row.golongan || "—"}</td>
			<td className="border-b border-border px-3 py-3 text-sm tabular-nums whitespace-nowrap">
				{formatOptionalDate(row.tmtGolongan)}
			</td>
			<td className="border-b border-border px-3 py-3 text-center text-sm tabular-nums">{row.mkgTahun ?? "—"}</td>
			<td className="border-b border-border px-3 py-3 text-center text-sm tabular-nums">{row.mkgBulan ?? "—"}</td>
			<td className="border-b border-border px-3 py-3 text-sm tabular-nums whitespace-nowrap">
				{formatOptionalDate(row.tmtKerja)}
			</td>
			<td className="border-b border-border px-3 py-3 text-center text-sm tabular-nums">{row.mkTahun ?? "—"}</td>
			<td className="border-b border-border px-3 py-3 text-center text-sm tabular-nums">{row.mkBulan ?? "—"}</td>
			<td className="border-b border-border px-3 py-3 text-sm whitespace-nowrap">{row.pendidikanTerakhir || "—"}</td>
			<td className="border-b border-border px-3 py-3 text-sm tabular-nums whitespace-nowrap">
				{formatBirthInfo(row.tempatLahir, row.tanggalLahir)}
			</td>
			<td className="border-b border-border px-3 py-3 text-center text-sm tabular-nums">—</td>
		</tr>
	));
}

export function KenaikanBerkalaPageClient() {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();

	const rawFilter = searchParams.get("filter");
	const rawJenisSk = searchParams.get("jenisSk");
	const filter: KenaikanBerkalaFilter = isPeriodFilter(rawFilter) ? rawFilter : "BULAN_INI";
	const jenisSk: KenaikanBerkalaJenisSk = isJenisSk(rawJenisSk) ? rawJenisSk : "SK_KENAIKAN_GAJI_BERKALA";

	const query = useLaporanKenaikanBerkala({ filter, jenisSk });
	const excelParams = new URLSearchParams({ filter, jenisSk });

	function updateParam(key: "filter" | "jenisSk", value: string) {
		const params = new URLSearchParams(searchParams.toString());
		params.set(key, value);
		router.replace(`${pathname}?${params.toString()}`, { scroll: false });
	}

	return (
		<div className="min-w-0 space-y-5">
			<header className="space-y-1">
				<h1 className="text-2xl font-semibold text-foreground">Daftar Kenaikan Gaji/Pangkat Berkala</h1>
				<p className="text-sm text-muted-foreground">
					Pantau daftar pegawai yang dijadwalkan menerima kenaikan gaji berkala atau kenaikan pangkat.
				</p>
			</header>

			<section
				aria-label="Daftar pegawai kenaikan berkala"
				className="min-w-0 overflow-hidden rounded-md border border-border bg-card"
			>
				<div className="flex flex-col justify-between gap-4 border-b border-border bg-muted/50 px-4 py-4 lg:flex-row lg:items-end">
					<div className="space-y-1">
						<h2 className="text-base font-semibold text-foreground">
							DAFTAR PEGAWAI YANG AKAN MENDAPATKAN KENAIKAN GAJI/PANGKAT BERKALA
						</h2>
						<p className="text-sm font-medium text-muted-foreground">{formatPeriodSubtitle(filter)}</p>
					</div>

					<div className="flex w-full flex-wrap items-end gap-3 lg:w-auto">
						<label
							htmlFor="periode-kenaikan-berkala"
							className="flex w-full flex-col gap-1 text-sm font-medium sm:w-auto sm:min-w-44"
						>
							Periode
							<select
								id="periode-kenaikan-berkala"
								value={filter}
								onChange={(event) => updateParam("filter", event.target.value)}
								className="h-11 w-full rounded-md border border-input bg-card px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
							>
								{PERIOD_FILTERS.map((item) => (
									<option key={item.value} value={item.value}>
										{item.label}
									</option>
								))}
							</select>
						</label>

						<label
							htmlFor="jenis-sk-kenaikan-berkala"
							className="flex w-full flex-col gap-1 text-sm font-medium sm:w-auto sm:min-w-52"
						>
							Jenis SK
							<select
								id="jenis-sk-kenaikan-berkala"
								value={jenisSk}
								onChange={(event) => updateParam("jenisSk", event.target.value)}
								className="h-11 w-full rounded-md border border-input bg-card px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
							>
								{JENIS_SK_OPTIONS.map((item) => (
									<option key={item.value} value={item.value}>
										{item.label}
									</option>
								))}
							</select>
						</label>

						<a
							href={`/api/proxy/laporan/kepegawaian/kenaikan_berkala/excel?${excelParams}`}
							className={buttonVariants({
								variant: "default",
								className: "h-11 w-full justify-center gap-2 sm:w-auto",
							})}
						>
							<FileDown aria-hidden="true" className="size-4" />
							Simpan Ke Excel
						</a>
					</div>
				</div>

				<div className="max-h-[min(68vh,48rem)] overflow-auto">
					<table className="w-full min-w-384 border-collapse text-left">
						<thead className="sticky top-0 z-10 bg-muted text-foreground shadow-[0_1px_0_var(--border)]">
							<tr>
								<th
									rowSpan={3}
									scope="col"
									className="border-b border-r border-border bg-muted px-3 py-2 text-center text-xs font-semibold whitespace-nowrap"
								>
									NO
								</th>
								<th
									rowSpan={3}
									scope="col"
									className="border-b border-r border-border bg-muted px-3 py-2 text-xs font-semibold whitespace-nowrap"
								>
									NAMA
								</th>
								<th
									rowSpan={3}
									scope="col"
									className="border-b border-r border-border bg-muted px-3 py-2 text-xs font-semibold whitespace-nowrap"
								>
									NIPAM
								</th>
								<th
									rowSpan={3}
									scope="col"
									className="border-b border-r border-border bg-muted px-3 py-2 text-xs font-semibold whitespace-nowrap"
								>
									JABATAN
								</th>
								<th
									rowSpan={3}
									scope="col"
									className="border-b border-r border-border bg-muted px-3 py-2 text-xs font-semibold whitespace-nowrap"
								>
									TMT JABATAN
								</th>
								<th
									rowSpan={3}
									scope="col"
									className="border-b border-r border-border bg-muted px-3 py-2 text-xs font-semibold whitespace-nowrap"
								>
									PANGKAT
								</th>
								<th
									rowSpan={3}
									scope="col"
									className="border-b border-r border-border bg-muted px-3 py-2 text-center text-xs font-semibold whitespace-nowrap"
								>
									GOL.
								</th>
								<th
									rowSpan={3}
									scope="col"
									className="border-b border-r border-border bg-muted px-3 py-2 text-xs font-semibold whitespace-nowrap"
								>
									TMT GOL
								</th>
								<th
									colSpan={5}
									scope="colgroup"
									className="border-b border-r border-border bg-muted px-3 py-2 text-center text-xs font-semibold whitespace-nowrap"
								>
									MASA KERJA
								</th>
								<th
									rowSpan={3}
									scope="col"
									className="border-b border-r border-border bg-muted px-3 py-2 text-xs font-semibold whitespace-nowrap"
								>
									PENDIDIKAN
								</th>
								<th
									rowSpan={3}
									scope="col"
									className="border-b border-r border-border bg-muted px-3 py-2 text-xs font-semibold whitespace-nowrap"
								>
									TEMPAT/TGL. LAHIR
								</th>
								<th
									rowSpan={3}
									scope="col"
									className="border-b border-border bg-muted px-3 py-2 text-center text-xs font-semibold whitespace-nowrap"
								>
									NILAI KINERJA RATA2 TAHUN KE 3 &amp; 4
								</th>
							</tr>
							<tr>
								<th
									colSpan={2}
									scope="colgroup"
									className="border-b border-r border-border bg-muted px-3 py-1.5 text-center text-xs font-semibold whitespace-nowrap"
								>
									GOL. TERAKHIR
								</th>
								<th
									rowSpan={2}
									scope="col"
									className="border-b border-r border-border bg-muted px-3 py-1.5 text-center text-xs font-semibold whitespace-nowrap"
								>
									MULAI BEKERJA
								</th>
								<th
									colSpan={2}
									scope="colgroup"
									className="border-b border-r border-border bg-muted px-3 py-1.5 text-center text-xs font-semibold whitespace-nowrap"
								>
									SELURUH
								</th>
							</tr>
							<tr>
								<th
									scope="col"
									className="border-b border-r border-border bg-muted px-3 py-1.5 text-center text-xs font-semibold whitespace-nowrap"
								>
									TH
								</th>
								<th
									scope="col"
									className="border-b border-r border-border bg-muted px-3 py-1.5 text-center text-xs font-semibold whitespace-nowrap"
								>
									BLN
								</th>
								<th
									scope="col"
									className="border-b border-r border-border bg-muted px-3 py-1.5 text-center text-xs font-semibold whitespace-nowrap"
								>
									TH
								</th>
								<th
									scope="col"
									className="border-b border-r border-border bg-muted px-3 py-1.5 text-center text-xs font-semibold whitespace-nowrap"
								>
									BLN
								</th>
							</tr>
							<tr aria-label="Nomor kolom">
								{COLUMN_NUMBERS.map((col, idx) => (
									<th
										key={col.label}
										colSpan={col.colSpan}
										scope="col"
										className={`border-b border-border bg-muted px-3 py-1 text-center text-xs font-medium text-muted-foreground tabular-nums ${
											idx < COLUMN_NUMBERS.length - 1 ? "border-r" : ""
										}`}
									>
										{col.label}
									</th>
								))}
							</tr>
						</thead>

						<tbody
							className={query.isPlaceholderData ? "opacity-60" : ""}
							aria-busy={query.isPending || query.isFetching}
						>
							{query.isPending ? (
								<tr>
									<td colSpan={16} className="px-4 py-8 text-center text-sm text-muted-foreground">
										<output>Memuat laporan kenaikan gaji/pangkat berkala...</output>
									</td>
								</tr>
							) : query.isError ? (
								<tr>
									<td colSpan={16} className="px-4 py-8 text-center text-sm text-destructive" role="alert">
										Laporan gagal dimuat. Coba muat ulang data.
									</td>
								</tr>
							) : (
								<KenaikanBerkalaRows rows={query.data ?? []} />
							)}
						</tbody>
					</table>
				</div>

				{query.isError ? (
					<div className="border-t border-border px-4 py-3">
						<Button type="button" variant="outline" onClick={() => query.refetch()} className="h-11">
							Coba lagi
						</Button>
					</div>
				) : null}
			</section>
		</div>
	);
}
