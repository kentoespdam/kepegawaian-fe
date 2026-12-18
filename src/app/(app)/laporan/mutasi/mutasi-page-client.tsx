"use client";

import { CalendarDays, Search } from "lucide-react";
import { type SubmitEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { useLaporanMutasi } from "@/hooks/laporan/useLaporanMutasi";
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

function formatDate(value?: string) {
	if (!value) return "—";
	const date = new Date(`${value.slice(0, 10)}T00:00:00`);
	return Number.isNaN(date.getTime())
		? value
		: new Intl.DateTimeFormat("id-ID", { day: "2-digit", month: "short", year: "numeric" }).format(date);
}

function getJenisLabel(value?: string) {
	return MUTASI_TYPES.find((type) => type.value === value)?.label ?? value ?? "—";
}

function ReportTable({ rows }: { rows: MutasiResponse[] }) {
	const seenKeys = new Map<string, number>();

	return (
		<div className="overflow-x-auto">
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
								className="border-b border-border px-3 py-3 font-semibold whitespace-nowrap"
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
									{formatDate(row.tmtBerlaku)}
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

export function MutasiPageClient() {
	const now = new Date();
	const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
	const yearStart = `${today.slice(0, 4)}-01-01`;
	const [draftFrom, setDraftFrom] = useState(yearStart);
	const [draftTo, setDraftTo] = useState(today);
	const [draftJenis, setDraftJenis] = useState("");
	const [params, setParams] = useState({ fromDate: yearStart, toDate: today, jenisMutasi: "" });
	const query = useLaporanMutasi(params);

	const submit = (event: SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (!draftFrom || !draftTo || draftFrom > draftTo) return;
		setParams({ fromDate: draftFrom, toDate: draftTo, jenisMutasi: draftJenis });
	};

	return (
		<div className="flex flex-col gap-5 p-4 sm:p-6">
			<header>
				<h1 className="text-xl font-semibold tracking-tight">Laporan Mutasi Pegawai</h1>
				<p className="mt-1 text-sm text-muted-foreground">
					Pantau perubahan lokasi kerja dan jabatan berdasarkan tanggal efektif.
				</p>
			</header>

			<form
				onSubmit={submit}
				className="grid grid-cols-1 gap-3 rounded-lg border-2 border-border bg-secondary/70 p-4 shadow-sm sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-end"
			>
				<div className="flex min-w-0 flex-col gap-1.5">
					<label htmlFor="jenis-mutasi" className="text-sm font-semibold text-foreground">
						Jenis Mutasi
					</label>
					<select
						id="jenis-mutasi"
						value={draftJenis}
						onChange={(event) => setDraftJenis(event.target.value)}
						className="h-11 w-full rounded-md border-2 border-input bg-card px-3 text-sm text-foreground shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
					>
						<option value="">Semua jenis mutasi</option>
						{MUTASI_TYPES.map((type) => (
							<option key={type.value} value={type.value}>
								{type.label}
							</option>
						))}
					</select>
				</div>
				<div className="flex min-w-0 flex-col gap-1.5">
					<label htmlFor="from-date" className="text-sm font-semibold text-foreground">
						Tanggal Efektif — Dari
					</label>
					<div className="relative">
						<CalendarDays
							aria-hidden="true"
							className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
						/>
						<input
							id="from-date"
							type="date"
							value={draftFrom}
							max={draftTo}
							onChange={(event) => setDraftFrom(event.target.value)}
							required
							className="h-11 w-full rounded-md border-2 border-input bg-card pl-10 pr-3 text-sm text-foreground shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						/>
					</div>
				</div>
				<div className="flex min-w-0 flex-col gap-1.5">
					<label htmlFor="to-date" className="text-sm font-semibold text-foreground">
						Sampai
					</label>
					<div className="relative">
						<CalendarDays
							aria-hidden="true"
							className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
						/>
						<input
							id="to-date"
							type="date"
							value={draftTo}
							min={draftFrom}
							onChange={(event) => setDraftTo(event.target.value)}
							required
							className="h-11 w-full rounded-md border-2 border-input bg-card pl-10 pr-3 text-sm text-foreground shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
						/>
					</div>
				</div>
				<Button
					type="submit"
					disabled={query.isFetching || draftFrom > draftTo}
					className="h-11 w-full gap-2 px-5 sm:w-auto"
				>
					<Search aria-hidden="true" className="size-4" /> Cari
				</Button>
			</form>

			<section aria-label="Hasil laporan mutasi" className="overflow-hidden rounded-lg border border-border bg-card">
				<div className="flex min-h-12 items-center justify-between border-b border-border px-4 py-3">
					<h2 className="text-sm font-semibold">Data Mutasi</h2>
					{query.data ? <p className="text-sm text-muted-foreground">{query.data.length} pegawai</p> : null}
				</div>
				{query.isPending ? (
					<output aria-live="polite" className="block px-4 py-10 text-center text-sm text-muted-foreground">
						Memuat laporan mutasi...
					</output>
				) : query.isError ? (
					<div className="px-4 py-10 text-center">
						<p className="text-sm text-destructive">Laporan mutasi gagal dimuat.</p>
						<Button type="button" variant="outline" onClick={() => query.refetch()} className="mt-3 h-11">
							Coba lagi
						</Button>
					</div>
				) : !query.data?.length ? (
					<p className="px-4 py-10 text-center text-sm text-muted-foreground">
						Tidak ada mutasi pada rentang tanggal yang dipilih.
					</p>
				) : (
					<ReportTable rows={query.data} />
				)}
			</section>
		</div>
	);
}
