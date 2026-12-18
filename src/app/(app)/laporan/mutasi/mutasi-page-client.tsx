"use client";

import { Search } from "lucide-react";
import { type SubmitEvent, useState } from "react";
import { LaporanFilterField, LaporanPageHeader, LaporanTableState } from "@/components/laporan/laporan-ui";
import { Button } from "@/components/ui/button";
import { useLaporanMutasi } from "@/hooks/laporan/useLaporanMutasi";
import { type MutasiFilterValues, useMutasiFilterUrl } from "@/hooks/laporan/useMutasiFilterUrl";
import { formatDateLong } from "@/lib/date";
import type { JenisRiwayatKepegawaian } from "@/types/_shared/enums";
import type { MutasiResponse } from "@/types/laporan/kepegawaian";

const MUTASI_TYPES: { value: JenisRiwayatKepegawaian; label: string }[] = [
	{ value: "PENGANGKATAN_PERTAMA", label: "Pengangkatan Pertama" },
	{ value: "MUTASI_LOKER", label: "Pindah Lokasi Kerja" },
	{ value: "MUTASI_JABATAN", label: "Mutasi Jabatan" },
	{ value: "MUTASI_GOLONGAN", label: "Mutasi Golongan" },
	{ value: "MUTASI_GAJI", label: "Mutasi Gaji" },
	{ value: "MUTASI_GAJI_BERKALA", label: "Kenaikan Gaji Berkala" },
	{ value: "TERMINASI", label: "Terminasi" },
];

function getJenisLabel(value?: string) {
	return MUTASI_TYPES.find((type) => type.value === value)?.label ?? value ?? "—";
}

function ReportTable({ rows }: { rows: MutasiResponse[] }) {
	const seenKeys = new Map<string, number>();

	return (
		<div className="min-w-0 max-h-[min(68vh,48rem)] overflow-auto">
			<table className="w-full min-w-275 border-collapse text-sm">
				<thead className="sticky top-0 z-10 bg-muted text-left text-foreground">
					<tr>
						{[
							"No.",
							"Jenis Mutasi",
							"NIPAM",
							"Nama Pegawai",
							"Tgl. Efektif",
							"Lokasi Kerja Lama",
							"Jabatan Lama",
							"Lokasi Kerja Baru",
							"Jabatan Baru",
							"Keterangan",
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
					{rows.map((row, index) => {
						const baseKey = JSON.stringify([
							row.nipam ?? "pegawai",
							row.nama ?? "",
							row.jenisMutasi ?? "",
							row.tmtBerlaku ?? "",
							row.namaOrganisasiLama ?? "",
							row.namaJabatanLama ?? "",
							row.namaGolonganLama ?? "",
							row.namaOrganisasi ?? "",
							row.namaJabatan ?? "",
							row.namaGolongan ?? "",
							row.notes ?? "",
						]);
						const occurrence = seenKeys.get(baseKey) ?? 0;
						seenKeys.set(baseKey, occurrence + 1);
						const rowKey = occurrence === 0 ? baseKey : `${baseKey}#${occurrence}`;

						return (
							<tr key={rowKey} className="min-h-11 even:bg-muted/40 hover:bg-accent/60">
								<td className="border-b border-border px-3 py-3 tabular-nums">{index + 1}</td>
								<td className="border-b border-border px-3 py-3 whitespace-nowrap">{getJenisLabel(row.jenisMutasi)}</td>
								<td className="border-b border-border px-3 py-3 tabular-nums whitespace-nowrap">{row.nipam || "—"}</td>
								<td className="border-b border-border px-3 py-3 font-medium whitespace-nowrap">{row.nama || "—"}</td>
								<td className="border-b border-border px-3 py-3 tabular-nums whitespace-nowrap">
									{formatDateLong(row.tmtBerlaku)}
								</td>
								<td className="border-b border-border px-3 py-3 min-w-48 whitespace-nowrap">
									{row.namaOrganisasiLama || "—"}
								</td>
								<td className="border-b border-border px-3 py-3 min-w-48 whitespace-nowrap">
									{row.namaJabatanLama || "—"}
								</td>
								<td className="border-b border-border px-3 py-3 min-w-48 whitespace-nowrap">
									{row.namaOrganisasi || "—"}
								</td>
								<td className="border-b border-border px-3 py-3 min-w-48 whitespace-nowrap">
									{row.namaJabatan || "—"}
								</td>
								<td className="border-b border-border px-3 py-3 min-w-48 whitespace-nowrap">{row.notes || "—"}</td>
							</tr>
						);
					})}
				</tbody>
			</table>
		</div>
	);
}

interface MutasiFilterFormProps {
	initialFrom: string;
	initialTo: string;
	initialJenis: string;
	isFetching: boolean;
	onApply: (values: MutasiFilterValues) => void;
}

function MutasiFilterForm({ initialFrom, initialTo, initialJenis, isFetching, onApply }: MutasiFilterFormProps) {
	const [draftFrom, setDraftFrom] = useState(initialFrom);
	const [draftTo, setDraftTo] = useState(initialTo);
	const [draftJenis, setDraftJenis] = useState(initialJenis);

	const submit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (!draftFrom || !draftTo || draftFrom > draftTo) return;
		onApply({ fromDate: draftFrom, toDate: draftTo, jenisMutasi: draftJenis });
	};

	return (
		<form
			onSubmit={submit}
			className="grid grid-cols-1 gap-3 rounded-lg border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end"
		>
			<LaporanFilterField
				id="jenis-mutasi"
				label="Jenis Mutasi"
				value={draftJenis}
				onChange={setDraftJenis}
				options={[{ value: "", label: "Semua jenis mutasi" }, ...MUTASI_TYPES]}
				controlClassName="sm:w-full sm:min-w-0"
			/>
			<LaporanFilterField
				id="from-date"
				label="Tanggal Efektif — Dari"
				type="date"
				value={draftFrom}
				onChange={setDraftFrom}
				controlClassName="sm:w-full sm:min-w-0"
			/>
			<LaporanFilterField
				id="to-date"
				label="Sampai"
				type="date"
				value={draftTo}
				onChange={setDraftTo}
				controlClassName="sm:w-full sm:min-w-0"
			/>
			<Button type="submit" disabled={isFetching || draftFrom > draftTo} className="h-11 w-full gap-2 px-5 sm:w-auto">
				<Search aria-hidden="true" className="size-4" /> Cari
			</Button>
		</form>
	);
}

export function MutasiPageClient() {
	const { filters, stateKey, applyFilters } = useMutasiFilterUrl();
	const query = useLaporanMutasi(filters);

	return (
		<div className="min-w-0 space-y-5">
			<LaporanPageHeader
				title="Laporan Mutasi Pegawai"
				description="Pantau perubahan lokasi kerja dan jabatan berdasarkan tanggal efektif."
			/>

			<MutasiFilterForm
				key={stateKey}
				initialFrom={filters.fromDate}
				initialTo={filters.toDate}
				initialJenis={filters.jenisMutasi}
				isFetching={query.isFetching}
				onApply={applyFilters}
			/>

			<section aria-label="Hasil laporan mutasi" className="overflow-hidden rounded-lg border border-border bg-card">
				<div className="flex min-h-12 items-center justify-between border-b border-border px-4 py-3">
					<h2 className="text-sm font-semibold">Data Mutasi</h2>
					{query.data ? <p className="text-sm text-muted-foreground">{query.data.length} pegawai</p> : null}
				</div>
				{query.isPending ? (
					<LaporanTableState variant="loading" message="Memuat laporan mutasi..." className="rounded-none border-0" />
				) : query.isError ? (
					<LaporanTableState
						variant="error"
						message="Laporan mutasi gagal dimuat."
						onRetry={() => query.refetch()}
						className="rounded-none border-0"
					/>
				) : !query.data?.length ? (
					<LaporanTableState
						variant="empty"
						message="Tidak ada mutasi pada rentang tanggal yang dipilih."
						className="rounded-none border-0"
					/>
				) : (
					<ReportTable rows={query.data} />
				)}
			</section>
		</div>
	);
}
