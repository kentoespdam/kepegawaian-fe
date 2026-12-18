"use client";

import { FileDown } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button, buttonVariants } from "@/components/ui/button";
import { type DaftarPensiunFilter, useLaporanDaftarPensiun } from "@/hooks/laporan/useLaporanDaftarPensiun";
import { formatDate } from "@/lib/date";
import type { DaftarPensiunResponse } from "@/types/laporan/kepegawaian";

const FILTERS: { value: DaftarPensiunFilter; label: string; monthOffset: number }[] = [
	{ value: "BULAN_INI", label: "Bulan ini", monthOffset: 0 },
	{ value: "GTE_1", label: "1 bulan lagi", monthOffset: 1 },
	{ value: "GTE_2", label: "2 bulan lagi", monthOffset: 2 },
];

const LEFT_HEADERS: { label: string; align?: "center" }[] = [
	{ label: "NO", align: "center" },
	{ label: "NAMA" },
	{ label: "NIPAM" },
	{ label: "JABATAN" },
	{ label: "TMT JABATAN" },
	{ label: "PANGKAT" },
	{ label: "GOL.", align: "center" },
	{ label: "TMT GOL" },
];

const RIGHT_HEADERS = ["PENDIDIKAN", "TEMPAT/TGL. LAHIR", "TMT PENSIUN"];

const COLUMN_NUMBERS = Array.from({ length: 14 }, (_, i) => ({
	label: i + 1,
	colSpan: i === 8 || i === 10 ? 2 : undefined,
}));

function isDaftarPensiunFilter(value: string | null): value is DaftarPensiunFilter {
	return FILTERS.some((item) => item.value === value);
}

function reportMonth(offset: number) {
	const date = new Date();
	date.setDate(1);
	date.setMonth(date.getMonth() + offset);
	return new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" }).format(date);
}

function cleanText(value?: string): string {
	const trimmed = value?.trim();
	return !trimmed || trimmed === "-" ? "" : trimmed;
}

function formatPendidikanLine(jenjang?: string, jurusan?: string, tahunLulus?: number): string {
	const parts = [
		cleanText(jenjang),
		cleanText(jurusan),
		tahunLulus != null && tahunLulus > 0 ? String(tahunLulus) : "",
	].filter(Boolean);
	return parts.join(" ") || "-";
}

function formatTempatTanggalLahir(tempatLahir?: string, tanggalLahir?: string): string {
	const place = cleanText(tempatLahir);
	const formattedDate = formatDate(tanggalLahir);
	const validDate = formattedDate !== "-" ? formattedDate : "";
	if (place && validDate) return `${place}, ${validDate}`;
	return place || validDate || "-";
}

function DaftarPensiunRows({ rows }: { rows: DaftarPensiunResponse[] }) {
	if (rows.length === 0) {
		return (
			<tr>
				<td colSpan={16} className="px-4 py-8 text-center text-sm text-muted-foreground">
					Tidak ada pegawai yang akan pensiun pada periode ini.
				</td>
			</tr>
		);
	}

	const base = "border-b border-border px-3 py-3 text-sm whitespace-nowrap";
	const dateCell = `${base} border-r tabular-nums`;
	const numCell = `${base} border-r text-center tabular-nums`;

	return rows.map((row, index) => {
		const cells: [string | number, string][] = [
			[index + 1, numCell],
			[cleanText(row.nama) || "-", `${base} border-r font-medium`],
			[cleanText(row.nipam) || "-", dateCell],
			[cleanText(row.namaJabatan) || "-", `${base} border-r`],
			[formatDate(row.tmtJabatan), dateCell],
			[cleanText(row.pangkat) || "-", `${base} border-r`],
			[cleanText(row.golongan) || "-", `${base} border-r text-center`],
			[formatDate(row.tmtGolongan), dateCell],
			[row.mkgTahun ?? "-", numCell],
			[row.mkgBulan ?? "-", numCell],
			[formatDate(row.tmtKerja), dateCell],
			[row.mkTahun ?? "-", numCell],
			[row.mkBulan ?? "-", numCell],
			[formatPendidikanLine(row.jenjangPendidikan, row.jurusan, row.tahunLulus), dateCell],
			[formatTempatTanggalLahir(row.tempatLahir, row.tanggalLahir), dateCell],
			[formatDate(row.tmtPensiun), `${base} tabular-nums`],
		];

		return (
			<tr key={row.id ?? `${row.nipam ?? "pegawai"}-${index}`} className="min-h-11 even:bg-muted/40 hover:bg-accent/60">
				{cells.map(([value, className], cellIndex) => (
					<td key={`${row.id ?? index}-${cellIndex}`} className={className}>
						{value}
					</td>
				))}
			</tr>
		);
	});
}

export function DaftarPensiunPageClient() {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const rawFilter = searchParams.get("filter");
	const filter: DaftarPensiunFilter = isDaftarPensiunFilter(rawFilter) ? rawFilter : "BULAN_INI";
	const query = useLaporanDaftarPensiun(filter);
	const activePeriod = FILTERS.find((item) => item.value === filter) ?? FILTERS[0];
	const excelParams = new URLSearchParams({ filter });

	function changeFilter(value: DaftarPensiunFilter) {
		const params = new URLSearchParams(searchParams.toString());
		params.set("filter", value);
		router.replace(`${pathname}?${params.toString()}`, { scroll: false });
	}

	return (
		<div className="min-w-0 space-y-5">
			<header className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
				<h1 className="text-2xl font-semibold text-foreground">Daftar Pensiun</h1>

				<div className="flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:w-auto">
					<div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:items-center">
						<label htmlFor="periode-pensiun" className="text-sm font-medium whitespace-nowrap text-foreground">
							Periode:
						</label>
						<select
							id="periode-pensiun"
							value={filter}
							onChange={(event) => changeFilter(event.target.value as DaftarPensiunFilter)}
							className="h-11 w-full rounded-md border border-input bg-card px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:w-auto sm:min-w-40"
						>
							{FILTERS.map((item) => (
								<option key={item.value} value={item.value}>
									{item.label}
								</option>
							))}
						</select>
					</div>

					<a
						href={`/api/proxy/laporan/kepegawaian/daftar_pensiun/excel?${excelParams}`}
						className={buttonVariants({ variant: "default", className: "h-11 w-full gap-2 sm:w-auto" })}
					>
						<FileDown aria-hidden="true" className="size-4" />
						Simpan Ke Excel
					</a>
				</div>
			</header>

			<section
				aria-label="Daftar pegawai yang akan mendapatkan hak pensiun"
				className="min-w-0 overflow-hidden rounded-md border border-border bg-card"
			>
				<div className="border-b border-border bg-muted/50 px-4 py-4 text-center">
					<h2 className="text-base font-semibold text-foreground">DAFTAR PEGAWAI YANG AKAN MENDAPATKAN HAK PENSIUN</h2>
					<p className="mt-1 text-sm font-medium text-muted-foreground tabular-nums">
						BULAN: {reportMonth(activePeriod.monthOffset).toUpperCase()}
					</p>
				</div>

				<div className="max-h-[min(68vh,48rem)] overflow-auto">
					<table className="w-full min-w-360 border-collapse text-left">
						<thead className="sticky top-0 z-10 bg-muted text-foreground shadow-[0_1px_0_var(--border)]">
							<tr>
								{LEFT_HEADERS.map((col) => (
									<th
										key={col.label}
										rowSpan={3}
										scope="col"
										className={`border-b border-r border-border bg-muted px-3 py-2 text-xs font-semibold whitespace-nowrap ${
											col.align === "center" ? "text-center" : ""
										}`}
									>
										{col.label}
									</th>
								))}
								<th
									colSpan={5}
									scope="colgroup"
									className="border-b border-r border-border bg-muted px-3 py-2 text-center text-xs font-semibold whitespace-nowrap"
								>
									MASA KERJA
								</th>
								{RIGHT_HEADERS.map((label, idx) => (
									<th
										key={label}
										rowSpan={3}
										scope="col"
										className={`border-b border-border bg-muted px-3 py-2 text-xs font-semibold whitespace-nowrap ${
											idx < RIGHT_HEADERS.length - 1 ? "border-r" : ""
										}`}
									>
										{label}
									</th>
								))}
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
								{["mkg-th", "mkg-bln", "mk-th", "mk-bln"].map((key) => (
									<th
										key={key}
										scope="col"
										className="border-b border-r border-border bg-muted px-3 py-1.5 text-center text-xs font-semibold whitespace-nowrap"
									>
										{key.endsWith("th") ? "TH" : "BLN"}
									</th>
								))}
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
										<output>Memuat laporan daftar pensiun...</output>
									</td>
								</tr>
							) : query.isError ? (
								<tr>
									<td colSpan={16} className="px-4 py-8 text-center text-sm text-destructive" role="alert">
										Laporan gagal dimuat. Coba muat ulang data.
									</td>
								</tr>
							) : (
								<DaftarPensiunRows rows={query.data ?? []} />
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
