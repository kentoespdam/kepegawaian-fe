"use client";

import { FileDown } from "lucide-react";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { type LtaFilter, useLaporanLta } from "@/hooks/laporan/useLaporanLta";
import type { LtaResponse } from "@/types/laporan/kepegawaian";

const FILTERS: { value: LtaFilter; label: string; monthOffset: number }[] = [
	{ value: "BULAN_INI", label: "Bulan ini", monthOffset: 0 },
	{ value: "GTE_1", label: "1 bulan lagi", monthOffset: 1 },
	{ value: "GTE_2", label: "2 bulan lagi", monthOffset: 2 },
];

function reportMonth(offset: number) {
	const date = new Date();
	date.setDate(1);
	date.setMonth(date.getMonth() + offset);
	return new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" }).format(date).toLocaleUpperCase("id-ID");
}

function formatDate(value?: string) {
	if (!value) return "-";
	const date = new Date(`${value.slice(0, 10)}T00:00:00`);
	return Number.isNaN(date.getTime())
		? value
		: new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "long", year: "numeric" }).format(date);
}

function LtaRows({ rows }: { rows: LtaResponse[] }) {
	if (rows.length === 0) {
		return (
			<tr>
				<td colSpan={9} className="border-b border-border px-3 py-3 text-sm">
					Tidak ada data
				</td>
			</tr>
		);
	}

	return rows.map((row, index) => (
		<tr
			key={row.id ?? `${row.nipam ?? "pegawai"}-${row.namaAnak ?? index}`}
			className="min-h-11 even:bg-muted/40 hover:bg-accent/60"
		>
			<td className="border-b border-border px-3 py-3 text-sm tabular-nums">{index + 1}</td>
			<td className="border-b border-border px-3 py-3 text-sm">{row.namaAnak || "-"}</td>
			<td className="border-b border-border px-3 py-3 text-sm">{row.jenisKelamin || "-"}</td>
			<td className="border-b border-border px-3 py-3 text-sm whitespace-nowrap">{formatDate(row.tanggalLahir)}</td>
			<td className="border-b border-border px-3 py-3 text-sm tabular-nums">{row.umur ?? "-"}</td>
			<td className="border-b border-border px-3 py-3 text-sm">{row.statusPendidikan || "-"}</td>
			<td className="border-b border-border px-3 py-3 text-sm">{row.namaKaryawan || "-"}</td>
			<td className="border-b border-border px-3 py-3 text-sm tabular-nums whitespace-nowrap">{row.nipam || "-"}</td>
			<td className="border-b border-border px-3 py-3 text-sm">{row.namaJabatan || "-"}</td>
		</tr>
	));
}

export function LepasTanggunganAnakPageClient() {
	const [selectedFilter, setSelectedFilter] = useState<LtaFilter>("BULAN_INI");
	const [filter, setFilter] = useState<LtaFilter>("BULAN_INI");
	const query = useLaporanLta(filter);
	const activePeriod = FILTERS.find((item) => item.value === filter) ?? FILTERS[0];
	const excelParams = new URLSearchParams({ filter });

	return (
		<div className="min-w-0 space-y-4 p-4 md:p-6">
			<header className="flex flex-wrap items-center justify-between gap-4 rounded-md border border-border bg-card px-4 py-3">
				<h1 className="text-lg font-semibold text-foreground">Daftar Anak Lepas Tanggungan</h1>
				<div className="flex flex-wrap items-center gap-3">
					<label htmlFor="periode-lta" className="text-sm font-medium">
						Periode
					</label>
					<select
						id="periode-lta"
						value={selectedFilter}
						onChange={(event) => setSelectedFilter(event.target.value as LtaFilter)}
						className="h-11 min-w-40 rounded-md border border-input bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
					>
						{FILTERS.map((item) => (
							<option key={item.value} value={item.value}>
								{item.label}
							</option>
						))}
					</select>
					<Button type="button" variant="outline" onClick={() => setFilter(selectedFilter)} className="h-11">
						Tampilkan
					</Button>
					<a
						href={`/api/proxy/laporan/kepegawaian/lepas_tanggungan_anak/excel?${excelParams}`}
						className={buttonVariants({ variant: "outline", className: "h-11 gap-2" })}
					>
						<FileDown aria-hidden="true" className="size-4" />
						Simpan ke Excel
					</a>
				</div>
			</header>

			<section
				aria-label="Daftar anak yang akan lepas tanggungan"
				className="min-w-0 overflow-hidden rounded-md border border-border bg-card"
			>
				<h2 className="px-3 pt-3 text-center text-base font-semibold uppercase">
					Daftar Anak yang Akan Lepas Tanggungan
					<span className="mt-1 block">Bulan: {reportMonth(activePeriod.monthOffset)}</span>
				</h2>
				<div className="max-h-[min(68vh,48rem)] overflow-auto p-3">
					<table className="w-full min-w-[68rem] border-collapse text-left">
						<thead className="sticky top-0 z-10 bg-muted text-foreground shadow-[0_1px_0_var(--border)]">
							<tr>
								{[
									"No",
									"Nama anak",
									"J/K",
									"Tgl lahir",
									"Usia",
									"Status pendidikan",
									"Nama karyawan",
									"NIPAM",
									"Jabatan",
								].map((heading) => (
									<th
										key={heading}
										scope="col"
										className="border border-border px-3 py-2 text-sm font-semibold whitespace-nowrap"
									>
										{heading}
									</th>
								))}
							</tr>
							<tr aria-label="Nomor kolom">
								{[1, 2, 3, 4, 5, 6, 7, 8, 9].map((number) => (
									<th
										key={number}
										scope="col"
										className="border border-border px-3 py-1 text-center text-sm font-medium"
									>
										{number}
									</th>
								))}
							</tr>
						</thead>
						<tbody aria-busy={query.isPending || query.isFetching}>
							{query.isPending ? (
								<tr>
									<td colSpan={9} className="border border-border px-3 py-3 text-sm">
										<output>Memuat laporan...</output>
									</td>
								</tr>
							) : query.isError ? (
								<tr>
									<td colSpan={9} className="border border-border px-3 py-3 text-sm text-destructive" role="alert">
										Laporan gagal dimuat.
									</td>
								</tr>
							) : (
								<LtaRows rows={query.data ?? []} />
							)}
						</tbody>
					</table>
				</div>
				{query.isError ? (
					<div className="px-3 pb-3">
						<Button type="button" variant="outline" onClick={() => query.refetch()} className="h-11">
							Coba lagi
						</Button>
					</div>
				) : null}
			</section>
		</div>
	);
}
