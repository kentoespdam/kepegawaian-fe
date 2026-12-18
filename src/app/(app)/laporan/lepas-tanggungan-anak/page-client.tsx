"use client";

import { FileDown } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Button, buttonVariants } from "@/components/ui/button";
import { type LtaFilter, useLaporanLta } from "@/hooks/laporan/useLaporanLta";
import type { LtaResponse } from "@/types/laporan/kepegawaian";

const FILTERS: { value: LtaFilter; label: string; monthOffset: number }[] = [
	{ value: "BULAN_INI", label: "Bulan ini", monthOffset: 0 },
	{ value: "GTE_1", label: "1 bulan lagi", monthOffset: 1 },
	{ value: "GTE_2", label: "2 bulan lagi", monthOffset: 2 },
];

function isLtaFilter(value: string | null): value is LtaFilter {
	return FILTERS.some((item) => item.value === value);
}

function reportMonth(offset: number) {
	const date = new Date();
	date.setDate(1);
	date.setMonth(date.getMonth() + offset);
	return new Intl.DateTimeFormat("id-ID", { month: "long", year: "numeric" }).format(date);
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
				<td colSpan={9} className="px-4 py-8 text-center text-sm text-muted-foreground">
					Tidak ada anak yang akan lepas tanggungan pada periode ini.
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
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const rawFilter = searchParams.get("filter");
	const filter: LtaFilter = isLtaFilter(rawFilter) ? rawFilter : "BULAN_INI";
	const query = useLaporanLta(filter);
	const activePeriod = FILTERS.find((item) => item.value === filter) ?? FILTERS[0];
	const excelParams = new URLSearchParams({ filter });

	function changeFilter(value: LtaFilter) {
		const params = new URLSearchParams(searchParams.toString());
		params.set("filter", value);
		router.replace(`${pathname}?${params.toString()}`, { scroll: false });
	}

	return (
		<div className="min-w-0 space-y-5">
			<header className="space-y-1">
				<h1 className="text-2xl font-semibold text-foreground">Daftar Anak Lepas Tanggungan</h1>
				<p className="text-sm text-muted-foreground">Pantau data anak pegawai berdasarkan periode.</p>
			</header>

			<section
				aria-label="Daftar anak yang akan lepas tanggungan"
				className="min-w-0 overflow-hidden rounded-md border border-border bg-card"
			>
				<div className="flex flex-col justify-between gap-4 border-b border-border bg-muted/50 px-4 py-4 lg:flex-row lg:items-center">
					<div className="space-y-1">
						<h2 className="text-lg font-semibold">Anak yang Akan Lepas Tanggungan</h2>
						<p className="text-sm text-muted-foreground">Periode laporan: {reportMonth(activePeriod.monthOffset)}</p>
					</div>
					<div className="flex w-full flex-wrap items-end gap-3 lg:w-auto">
						<label
							htmlFor="periode-lta"
							className="flex w-full flex-col gap-1 text-sm font-medium sm:w-auto sm:min-w-40"
						>
							Periode
							<select
								id="periode-lta"
								value={filter}
								onChange={(event) => changeFilter(event.target.value as LtaFilter)}
								className="h-11 w-full rounded-md border border-input bg-card px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
							>
								{FILTERS.map((item) => (
									<option key={item.value} value={item.value}>
										{item.label}
									</option>
								))}
							</select>
						</label>
						<a
							href={`/api/proxy/laporan/kepegawaian/lepas_tanggungan_anak/excel?${excelParams}`}
							className={buttonVariants({
								variant: "default",
								className: "h-11 w-full justify-center gap-2 sm:w-auto",
							})}
						>
							<FileDown aria-hidden="true" className="size-4" />
							Simpan ke Excel
						</a>
					</div>
				</div>
				<div className="max-h-[min(68vh,48rem)] overflow-auto">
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
										className="border-b border-border px-3 py-3 text-sm font-semibold whitespace-nowrap"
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
										className="border-b border-border px-3 py-1 text-center text-sm font-medium text-muted-foreground"
									>
										{number}
									</th>
								))}
							</tr>
						</thead>
						<tbody aria-busy={query.isPending || query.isFetching}>
							{query.isPending ? (
								<tr>
									<td colSpan={9} className="px-4 py-8 text-center text-sm text-muted-foreground">
										<output>Memuat laporan anak lepas tanggungan...</output>
									</td>
								</tr>
							) : query.isError ? (
								<tr>
									<td colSpan={9} className="px-4 py-8 text-center text-sm text-destructive" role="alert">
										Laporan gagal dimuat. Coba muat ulang data.
									</td>
								</tr>
							) : (
								<LtaRows rows={query.data ?? []} />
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
