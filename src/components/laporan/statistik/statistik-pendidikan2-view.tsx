"use client";

import { useState } from "react";
import { LaporanExportButton, LaporanTableState } from "@/components/laporan/laporan-ui";
import { exportStatistikPendidikan2Excel } from "@/lib/api/laporan/statistik";
import type { StatistikPendidikan2Response } from "@/types/laporan/kepegawaian";

interface StatistikPendidikan2ViewProps {
	data: StatistikPendidikan2Response[];
	tahun: number;
	bulan: number;
}

export function StatistikPendidikan2View({ data, tahun, bulan }: StatistikPendidikan2ViewProps) {
	const [isExporting, setIsExporting] = useState(false);

	async function handleExport() {
		try {
			setIsExporting(true);
			await exportStatistikPendidikan2Excel(tahun, bulan);
		} finally {
			setIsExporting(false);
		}
	}

	return (
		<div className="flex min-w-0 flex-col gap-4 rounded-lg border border-border bg-card p-4 sm:p-5">
			<div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
				<div className="min-w-0 space-y-1">
					<h2 className="text-base font-semibold">Tabel Silang Statistik Pendidikan</h2>
					<p className="text-xs text-muted-foreground">
						Periode: {String(bulan).padStart(2, "0")}/{tahun}
					</p>
				</div>
				<LaporanExportButton
					onClick={handleExport}
					loading={isExporting}
					disabled={data.length === 0}
					icon="file-down"
					className="self-start sm:self-auto"
				/>
			</div>

			{data.length === 0 ? (
				<LaporanTableState
					variant="empty"
					message="Tidak ada data statistik pendidikan untuk periode ini."
					className="border-dashed bg-transparent"
				/>
			) : (
				<div className="min-w-0 max-h-[min(68vh,48rem)] overflow-auto rounded-lg border border-border">
					<table className="w-full border-collapse text-sm">
						<thead className="sticky top-0 z-10 bg-muted text-xs text-foreground">
							<tr>
								<th rowSpan={2} className="border-b border-r border-border px-3 py-3 text-center font-semibold">
									NO
								</th>
								<th rowSpan={2} className="border-b border-r border-border px-3 py-3 text-left font-semibold">
									PENDIDIKAN
								</th>
								<th colSpan={6} className="border-b border-r border-border px-3 py-2 text-center font-semibold">
									GOLONGAN
								</th>
								<th colSpan={5} className="border-b border-r border-border px-3 py-2 text-center font-semibold">
									STATUS PEGAWAI
								</th>
								<th colSpan={4} className="border-b border-r border-border px-3 py-2 text-center font-semibold">
									UNIT KERJA
								</th>
								<th colSpan={3} className="border-b border-border px-3 py-2 text-center font-semibold">
									JENIS KELAMIN
								</th>
							</tr>
							<tr>
								<th className="border-b border-r border-border px-3 py-2 text-center font-semibold">Non</th>
								<th className="border-b border-r border-border px-3 py-2 text-center font-semibold">A</th>
								<th className="border-b border-r border-border px-3 py-2 text-center font-semibold">B</th>
								<th className="border-b border-r border-border px-3 py-2 text-center font-semibold">C</th>
								<th className="border-b border-r border-border px-3 py-2 text-center font-semibold">D</th>
								<th className="border-b border-r border-border px-3 py-2 text-center font-semibold">Jml</th>
								<th className="border-b border-r border-border px-3 py-2 text-center font-semibold">Ktk</th>
								<th className="border-b border-r border-border px-3 py-2 text-center font-semibold">Cpg</th>
								<th className="border-b border-r border-border px-3 py-2 text-center font-semibold">Hon</th>
								<th className="border-b border-r border-border px-3 py-2 text-center font-semibold">Ttp</th>
								<th className="border-b border-r border-border px-3 py-2 text-center font-semibold">Jml</th>
								<th className="border-b border-r border-border px-3 py-2 text-center font-semibold">Adm</th>
								<th className="border-b border-r border-border px-3 py-2 text-center font-semibold">Ply</th>
								<th className="border-b border-r border-border px-3 py-2 text-center font-semibold">Tek</th>
								<th className="border-b border-r border-border px-3 py-2 text-center font-semibold">Jml</th>
								<th className="border-b border-r border-border px-3 py-2 text-center font-semibold">L</th>
								<th className="border-b border-r border-border px-3 py-2 text-center font-semibold">P</th>
								<th className="border-b border-border px-3 py-2 text-center font-semibold">Jml</th>
							</tr>
						</thead>
						<tbody>
							{data.map((row, idx) => (
								<tr
									key={row.id ?? idx}
									className="min-h-11 border-b border-border last:border-b-0 even:bg-muted/40 hover:bg-accent/60"
								>
									<td className="border-r border-border px-3 py-3 text-center text-muted-foreground tabular-nums">
										{idx + 1}
									</td>
									<td className="border-r border-border px-3 py-3 font-medium whitespace-nowrap">
										{row.pendidikan ?? "—"}
									</td>
									<td className="border-r border-border px-3 py-3 text-right tabular-nums">{row.nonGolongan ?? 0}</td>
									<td className="border-r border-border px-3 py-3 text-right tabular-nums">{row.golonganA ?? 0}</td>
									<td className="border-r border-border px-3 py-3 text-right tabular-nums">{row.golonganB ?? 0}</td>
									<td className="border-r border-border px-3 py-3 text-right tabular-nums">{row.golonganC ?? 0}</td>
									<td className="border-r border-border px-3 py-3 text-right tabular-nums">{row.golonganD ?? 0}</td>
									<td className="border-r border-border px-3 py-3 text-right font-semibold tabular-nums">
										{row.jmlGolongan ?? 0}
									</td>
									<td className="border-r border-border px-3 py-3 text-right tabular-nums">{row.kontrak ?? 0}</td>
									<td className="border-r border-border px-3 py-3 text-right tabular-nums">{row.capeg ?? 0}</td>
									<td className="border-r border-border px-3 py-3 text-right tabular-nums">{row.honorer ?? 0}</td>
									<td className="border-r border-border px-3 py-3 text-right tabular-nums">{row.tetap ?? 0}</td>
									<td className="border-r border-border px-3 py-3 text-right font-semibold tabular-nums">
										{row.jmlStatusPegawai ?? 0}
									</td>
									<td className="border-r border-border px-3 py-3 text-right tabular-nums">{row.adm ?? 0}</td>
									<td className="border-r border-border px-3 py-3 text-right tabular-nums">{row.pelayanan ?? 0}</td>
									<td className="border-r border-border px-3 py-3 text-right tabular-nums">{row.teknik ?? 0}</td>
									<td className="border-r border-border px-3 py-3 text-right font-semibold tabular-nums">
										{row.jmlUnitKerja ?? 0}
									</td>
									<td className="border-r border-border px-3 py-3 text-right tabular-nums">{row.pria ?? 0}</td>
									<td className="border-r border-border px-3 py-3 text-right tabular-nums">{row.wanita ?? 0}</td>
									<td className="px-3 py-3 text-right font-semibold tabular-nums">{row.jmlJenisKelamin ?? 0}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}
		</div>
	);
}
