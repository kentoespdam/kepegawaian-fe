"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
	LaporanExportButton,
	LaporanFilterField,
	LaporanPageHeader,
	LaporanTableState,
} from "@/components/laporan/laporan-ui";
import { type LtaFilter, useLaporanLta } from "@/hooks/laporan/useLaporanLta";
import { formatDateLong } from "@/lib/date";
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

function LtaRows({ rows }: { rows: LtaResponse[] }) {
	return rows.map((row, index) => (
		<tr
			key={row.id ?? `${row.nipam ?? "pegawai"}-${row.namaAnak ?? index}`}
			className="min-h-11 even:bg-muted/40 hover:bg-accent/60"
		>
			<td className="border-b border-border px-3 py-3 text-sm tabular-nums">{index + 1}</td>
			<td className="border-b border-border px-3 py-3 text-sm">{row.namaAnak || "—"}</td>
			<td className="border-b border-border px-3 py-3 text-sm">{row.jenisKelamin || "—"}</td>
			<td className="border-b border-border px-3 py-3 text-sm whitespace-nowrap">{formatDateLong(row.tanggalLahir)}</td>
			<td className="border-b border-border px-3 py-3 text-sm tabular-nums">{row.umur ?? "—"}</td>
			<td className="border-b border-border px-3 py-3 text-sm">{row.statusPendidikan || "—"}</td>
			<td className="border-b border-border px-3 py-3 text-sm">{row.namaKaryawan || "—"}</td>
			<td className="border-b border-border px-3 py-3 text-sm tabular-nums whitespace-nowrap">{row.nipam || "—"}</td>
			<td className="border-b border-border px-3 py-3 text-sm">{row.namaJabatan || "—"}</td>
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
			<LaporanPageHeader
				title="Daftar Anak Lepas Tanggungan"
				description="Pantau data anak pegawai berdasarkan periode."
				actions={
					<>
						<LaporanFilterField
							id="periode-lta"
							label="Periode"
							value={filter}
							onChange={(value) => changeFilter(value as LtaFilter)}
							options={FILTERS}
							controlClassName="sm:min-w-44"
						/>
						<LaporanExportButton href={`/api/proxy/laporan/kepegawaian/lepas_tanggungan_anak/excel?${excelParams}`} />
					</>
				}
			/>

			<section
				aria-label="Daftar anak yang akan lepas tanggungan"
				className="min-w-0 overflow-hidden rounded-lg border border-border bg-card"
			>
				<div className="border-b border-border bg-muted/50 px-4 py-4">
					<div className="space-y-1">
						<h2 className="text-lg font-semibold">Anak yang Akan Lepas Tanggungan</h2>
						<p className="text-sm text-muted-foreground">Periode laporan: {reportMonth(activePeriod.monthOffset)}</p>
					</div>
				</div>
				{query.isPending ? (
					<LaporanTableState
						variant="loading"
						message="Memuat laporan anak lepas tanggungan..."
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
						message="Tidak ada anak yang akan lepas tanggungan pada periode ini."
						className="rounded-none border-0"
					/>
				) : (
					<div className={query.isPlaceholderData ? "opacity-60" : ""} aria-busy={query.isPlaceholderData}>
						<div className="max-h-[min(68vh,48rem)] overflow-auto">
							<table className="w-full min-w-272 border-collapse text-left">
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
												className="border-b border-border px-3 py-3 text-xs font-semibold whitespace-nowrap"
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
												className="border-b border-border px-3 py-1 text-center text-xs font-medium text-muted-foreground tabular-nums"
											>
												{number}
											</th>
										))}
									</tr>
								</thead>
								<tbody>
									<LtaRows rows={query.data} />
								</tbody>
							</table>
						</div>
					</div>
				)}
			</section>
		</div>
	);
}
