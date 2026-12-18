"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
	LaporanExportButton,
	LaporanFilterField,
	LaporanPageHeader,
	LaporanTableState,
} from "@/components/laporan/laporan-ui";
import { type DaftarPensiunFilter, useLaporanDaftarPensiun } from "@/hooks/laporan/useLaporanDaftarPensiun";
import { formatDateLong } from "@/lib/date";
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
	return parts.join(" ") || "—";
}

function formatTempatTanggalLahir(tempatLahir?: string, tanggalLahir?: string): string {
	const place = cleanText(tempatLahir);
	const formattedDate = formatDateLong(tanggalLahir);
	const validDate = formattedDate !== "—" ? formattedDate : "";
	if (place && validDate) return `${place}, ${validDate}`;
	return place || validDate || "—";
}

function DaftarPensiunRows({ rows }: { rows: DaftarPensiunResponse[] }) {
	const base = "border-b border-border px-3 py-3 text-sm whitespace-nowrap";
	const dateCell = `${base} border-r tabular-nums`;
	const numCell = `${base} border-r text-center tabular-nums`;

	return rows.map((row, index) => {
		const cells: [string | number, string][] = [
			[index + 1, numCell],
			[cleanText(row.nama) || "—", `${base} border-r font-medium`],
			[cleanText(row.nipam) || "—", dateCell],
			[cleanText(row.namaJabatan) || "—", `${base} border-r`],
			[formatDateLong(row.tmtJabatan), dateCell],
			[cleanText(row.pangkat) || "—", `${base} border-r`],
			[cleanText(row.golongan) || "—", `${base} border-r text-center`],
			[formatDateLong(row.tmtGolongan), dateCell],
			[row.mkgTahun ?? "—", numCell],
			[row.mkgBulan ?? "—", numCell],
			[formatDateLong(row.tmtKerja), dateCell],
			[row.mkTahun ?? "—", numCell],
			[row.mkBulan ?? "—", numCell],
			[formatPendidikanLine(row.jenjangPendidikan, row.jurusan, row.tahunLulus), dateCell],
			[formatTempatTanggalLahir(row.tempatLahir, row.tanggalLahir), dateCell],
			[formatDateLong(row.tmtPensiun), `${base} tabular-nums`],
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
			<LaporanPageHeader
				title="Daftar Pensiun"
				description="Pantau daftar pegawai yang akan mendapatkan hak pensiun berdasarkan periode."
				actions={
					<>
						<LaporanFilterField
							id="periode-pensiun"
							label="Periode"
							value={filter}
							onChange={(value) => changeFilter(value as DaftarPensiunFilter)}
							options={FILTERS}
							controlClassName="sm:min-w-44"
						/>
						<LaporanExportButton href={`/api/proxy/laporan/kepegawaian/daftar_pensiun/excel?${excelParams}`} />
					</>
				}
			/>

			<section
				aria-label="Daftar pegawai yang akan mendapatkan hak pensiun"
				className="min-w-0 overflow-hidden rounded-lg border border-border bg-card"
			>
				<div className="border-b border-border bg-muted/50 px-4 py-4 text-center">
					<h2 className="text-base font-semibold text-foreground">DAFTAR PEGAWAI YANG AKAN MENDAPATKAN HAK PENSIUN</h2>
					<p className="mt-1 text-sm font-medium text-muted-foreground tabular-nums">
						BULAN: {reportMonth(activePeriod.monthOffset).toUpperCase()}
					</p>
				</div>

				{query.isPending ? (
					<LaporanTableState
						variant="loading"
						message="Memuat laporan daftar pensiun..."
						className="rounded-none border-0"
					/>
				) : query.isError ? (
					<LaporanTableState
						variant="error"
						message="Laporan gagal dimuat. Coba muat ulang data."
						onRetry={() => query.refetch()}
						className="rounded-none border-0"
					/>
				) : !query.data?.length ? (
					<LaporanTableState
						variant="empty"
						message="Tidak ada pegawai yang akan pensiun pada periode ini."
						className="rounded-none border-0"
					/>
				) : (
					<div className={query.isPlaceholderData ? "opacity-60" : ""} aria-busy={query.isPlaceholderData}>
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

								<tbody>
									<DaftarPensiunRows rows={query.data} />
								</tbody>
							</table>
						</div>
					</div>
				)}
			</section>
		</div>
	);
}
