"use client";

import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { type KontrakFilter, useLaporanKontrak } from "@/hooks/laporan/useLaporanKontrak";
import type { KontrakResponse } from "@/types/laporan/kepegawaian";

const FILTERS: { value: KontrakFilter; label: string }[] = [
	{ value: "AKTIF", label: "Tampilkan semua yang aktif" },
	{ value: "THIS_MONTH", label: "Berakhir bulan ini" },
	{ value: "GTE_1_MONTH", label: "Berakhir 1 bulan lagi" },
	{ value: "GTE_2_MONTH", label: "Berakhir 2 bulan lagi" },
	{ value: "GTE_3_MONTH", label: "Berakhir 3 bulan lagi" },
	{ value: "ENDED", label: "Kontrak telah berakhir" },
];
const SKELETON_ROWS = ["skeleton-a", "skeleton-b", "skeleton-c", "skeleton-d", "skeleton-e", "skeleton-f"];

export function formatKontrakDate(value?: string) {
	if (!value) return "—";
	const date = new Date(`${value.slice(0, 10)}T00:00:00`);
	return Number.isNaN(date.getTime())
		? value
		: new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric" }).format(date);
}

function remainingTerm(row: KontrakResponse) {
	if (row.sisaTahun === undefined && row.sisaBulan === undefined) return "—";
	const years = row.sisaTahun ?? 0;
	const months = row.sisaBulan ?? 0;
	return `${years} tahun ${months} bulan`;
}

function ContractRows({ rows }: { rows: KontrakResponse[] }) {
	return (
		<div className="max-h-[min(68vh,48rem)] overflow-auto">
			<table className="w-full min-w-[62rem] border-collapse text-sm">
				<thead className="sticky top-0 z-10 bg-muted text-left text-foreground shadow-[0_1px_0_var(--border)]">
					<tr>
						{[
							"NIPAM",
							"Nama pegawai",
							"Nomor kontrak",
							"Unit kerja",
							"Jabatan",
							"Tanggal mulai kontrak",
							"Tanggal akhir kontrak",
							"Sisa masa aktif",
						].map((heading) => (
							<th
								key={heading}
								scope="col"
								className="border-b border-border px-3 py-3 font-semibold whitespace-nowrap"
							>
								{heading}
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{rows.map((row, index) => (
						<tr
							key={`${row.nipam ?? "pegawai"}-${row.nomorKontrak ?? index}`}
							className="min-h-11 even:bg-muted/40 hover:bg-accent/60"
						>
							<td className="border-b border-border px-3 py-3 tabular-nums whitespace-nowrap">{row.nipam || "—"}</td>
							<td className="border-b border-border px-3 py-3 font-medium whitespace-nowrap">{row.nama || "—"}</td>
							<td className="border-b border-border px-3 py-3 tabular-nums whitespace-nowrap">
								{row.nomorKontrak || "—"}
							</td>
							<td className="border-b border-border px-3 py-3 whitespace-nowrap">{row.namaOrganisasi || "—"}</td>
							<td className="border-b border-border px-3 py-3 whitespace-nowrap">{row.namaJabatan || "—"}</td>
							<td className="border-b border-border px-3 py-3 tabular-nums whitespace-nowrap">
								{formatKontrakDate(row.tanggalMulai)}
							</td>
							<td className="border-b border-border px-3 py-3 tabular-nums whitespace-nowrap">
								{formatKontrakDate(row.tanggalSelesai)}
							</td>
							<td className="border-b border-border px-3 py-3 tabular-nums whitespace-nowrap">{remainingTerm(row)}</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}

export function KontrakPageClient() {
	const [filter, setFilter] = useState<KontrakFilter>("AKTIF");
	const query = useLaporanKontrak(filter);
	const activeFilter = FILTERS.find((item) => item.value === filter);

	return (
		<div className="min-w-0 space-y-5 p-4 md:p-6">
			<header>
				<h1 className="text-2xl font-semibold text-foreground">Monitoring kontrak</h1>
				<p className="mt-1 text-sm text-muted-foreground">
					Pantau masa berlaku kontrak pegawai dan tanggal berakhirnya.
				</p>
			</header>

			<div className="grid min-w-0 gap-4 lg:grid-cols-[15rem_minmax(0,1fr)]">
				<aside aria-label="Filter masa berlaku kontrak" className="rounded-lg border border-border bg-card p-3">
					<h2 className="mb-2 px-2 text-sm font-semibold">Masa berlaku kontrak</h2>
					<fieldset
						aria-label="Filter kontrak"
						className="flex min-w-0 gap-1 overflow-x-auto lg:flex-col lg:overflow-visible"
					>
						{FILTERS.map((item) => (
							<button
								key={item.value}
								type="button"
								aria-pressed={filter === item.value}
								onClick={() => setFilter(item.value)}
								className={`min-h-11 shrink-0 rounded-md px-3 text-left text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:w-full ${
									filter === item.value
										? "bg-accent font-semibold text-accent-foreground"
										: "text-muted-foreground hover:bg-muted hover:text-foreground"
								}`}
							>
								{item.label}
							</button>
						))}
					</fieldset>
				</aside>

				<section
					aria-label="Hasil monitoring kontrak"
					className="min-w-0 overflow-hidden rounded-lg border border-border bg-card"
				>
					<div className="flex min-h-14 flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
						<div>
							<h2 className="text-sm font-semibold">{activeFilter?.label}</h2>
							{query.data ? <p className="mt-0.5 text-sm text-muted-foreground">{query.data.length} kontrak</p> : null}
						</div>
						<Button
							type="button"
							variant="outline"
							onClick={() => query.refetch()}
							disabled={query.isFetching}
							className="h-11 gap-2"
						>
							<RefreshCw aria-hidden="true" className={`size-4 ${query.isFetching ? "animate-spin" : ""}`} />
							Muat ulang
						</Button>
					</div>

					{query.isPending ? (
						<output className="block space-y-3 p-4" aria-label="Memuat data kontrak">
							{SKELETON_ROWS.map((key) => (
								<div key={key} className="h-11 animate-pulse rounded bg-muted" />
							))}
						</output>
					) : query.isError ? (
						<div className="px-4 py-12 text-center" role="alert">
							<p className="text-sm text-destructive">Laporan kontrak gagal dimuat.</p>
							<Button type="button" variant="outline" onClick={() => query.refetch()} className="mt-3 h-11">
								Coba lagi
							</Button>
						</div>
					) : query.data?.length ? (
						<div className={query.isPlaceholderData ? "opacity-60" : ""} aria-busy={query.isPlaceholderData}>
							<ContractRows rows={query.data} />
						</div>
					) : (
						<p className="px-4 py-12 text-center text-sm text-muted-foreground">
							Tidak ada data kontrak untuk filter ini.
						</p>
					)}
				</section>
			</div>
		</div>
	);
}
