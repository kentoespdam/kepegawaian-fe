"use client";

import { RefreshCw } from "lucide-react";
import { LaporanFilterField, LaporanPageHeader, LaporanTableState } from "@/components/laporan/laporan-ui";
import { Button } from "@/components/ui/button";
import { useKontrakFilterUrl } from "@/hooks/laporan/useKontrakFilterUrl";
import { type KontrakFilter, useLaporanKontrak } from "@/hooks/laporan/useLaporanKontrak";
import { formatDateLong } from "@/lib/date";
import type { KontrakResponse } from "@/types/laporan/kepegawaian";

const FILTERS: { value: KontrakFilter; label: string }[] = [
	{ value: "AKTIF", label: "Tampilkan semua yang aktif" },
	{ value: "THIS_MONTH", label: "Berakhir bulan ini" },
	{ value: "GTE_1_MONTH", label: "Berakhir 1 bulan lagi" },
	{ value: "GTE_2_MONTH", label: "Berakhir 2 bulan lagi" },
	{ value: "GTE_3_MONTH", label: "Berakhir 3 bulan lagi" },
	{ value: "ENDED", label: "Kontrak telah berakhir" },
];
export function formatKontrakDate(value?: string) {
	return formatDateLong(value);
}

function remainingTerm(row: KontrakResponse) {
	if (row.sisaTahun === undefined && row.sisaBulan === undefined) return "—";
	const years = row.sisaTahun ?? 0;
	const months = row.sisaBulan ?? 0;
	return `${years} tahun ${months} bulan`;
}

function ContractRows({ rows }: { rows: KontrakResponse[] }) {
	return (
		<div className="min-w-0 max-h-[min(68vh,48rem)] overflow-auto">
			<table className="w-full min-w-248 border-collapse text-sm">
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
								className="border-b border-border px-3 py-3 text-xs font-semibold whitespace-nowrap"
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
	const { filter, setFilter } = useKontrakFilterUrl();
	const query = useLaporanKontrak(filter);
	const activeFilter = FILTERS.find((item) => item.value === filter);

	return (
		<div className="min-w-0 space-y-5">
			<LaporanPageHeader
				title="Monitoring kontrak"
				description="Pantau masa berlaku kontrak pegawai dan tanggal berakhirnya."
				actions={
					<LaporanFilterField
						id="filter-kontrak"
						label="Masa berlaku kontrak"
						value={filter}
						onChange={(value) => setFilter(value as KontrakFilter)}
						options={FILTERS}
						controlClassName="sm:min-w-60"
					/>
				}
			/>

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
					<LaporanTableState variant="loading" message="Memuat laporan kontrak..." className="rounded-none border-0" />
				) : query.isError ? (
					<LaporanTableState
						variant="error"
						message="Laporan kontrak gagal dimuat."
						onRetry={() => query.refetch()}
						className="rounded-none border-0"
					/>
				) : !query.data?.length ? (
					<LaporanTableState
						variant="empty"
						message="Tidak ada data kontrak untuk filter ini."
						className="rounded-none border-0"
					/>
				) : (
					<div
						className={query.isPlaceholderData ? "min-w-0 opacity-60" : "min-w-0"}
						aria-busy={query.isPlaceholderData}
					>
						<ContractRows rows={query.data} />
					</div>
				)}
			</section>
		</div>
	);
}
