"use client";

import { Download } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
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
		<div className="flex flex-col gap-4 rounded-xl border bg-card p-5">
			<div className="flex flex-wrap items-center justify-between gap-3">
				<div>
					<h2 className="text-base font-semibold">Tabel Silang Statistik Pendidikan</h2>
					<p className="text-xs text-muted-foreground">
						Periode: {String(bulan).padStart(2, "0")}/{tahun}
					</p>
				</div>
				<Button
					type="button"
					variant="outline"
					size="sm"
					onClick={handleExport}
					disabled={isExporting || data.length === 0}
				>
					<Download className="mr-1.5 h-3.5 w-3.5" />
					{isExporting ? "Mengunduh..." : "Export Excel"}
				</Button>
			</div>

			{data.length === 0 ? (
				<div className="flex h-48 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
					Tidak ada data statistik pendidikan untuk periode ini.
				</div>
			) : (
				<div className="overflow-x-auto rounded-lg border">
					<table className="w-full border-collapse text-xs">
						<thead className="bg-muted/60 text-foreground">
							<tr>
								<th rowSpan={2} className="border-b border-r px-2.5 py-2 text-center font-semibold">
									NO
								</th>
								<th rowSpan={2} className="border-b border-r px-3 py-2 text-left font-semibold">
									PENDIDIKAN
								</th>
								<th colSpan={6} className="border-b border-r px-2 py-1.5 text-center font-semibold">
									GOLONGAN
								</th>
								<th colSpan={5} className="border-b border-r px-2 py-1.5 text-center font-semibold">
									STATUS PEGAWAI
								</th>
								<th colSpan={4} className="border-b border-r px-2 py-1.5 text-center font-semibold">
									UNIT KERJA
								</th>
								<th colSpan={3} className="border-b px-2 py-1.5 text-center font-semibold">
									JENIS KELAMIN
								</th>
							</tr>
							<tr>
								<th className="border-b border-r px-2 py-1 text-center font-semibold">Non</th>
								<th className="border-b border-r px-2 py-1 text-center font-semibold">A</th>
								<th className="border-b border-r px-2 py-1 text-center font-semibold">B</th>
								<th className="border-b border-r px-2 py-1 text-center font-semibold">C</th>
								<th className="border-b border-r px-2 py-1 text-center font-semibold">D</th>
								<th className="border-b border-r px-2 py-1 text-center font-semibold">Jml</th>
								<th className="border-b border-r px-2 py-1 text-center font-semibold">Ktk</th>
								<th className="border-b border-r px-2 py-1 text-center font-semibold">Cpg</th>
								<th className="border-b border-r px-2 py-1 text-center font-semibold">Hon</th>
								<th className="border-b border-r px-2 py-1 text-center font-semibold">Ttp</th>
								<th className="border-b border-r px-2 py-1 text-center font-semibold">Jml</th>
								<th className="border-b border-r px-2 py-1 text-center font-semibold">Adm</th>
								<th className="border-b border-r px-2 py-1 text-center font-semibold">Ply</th>
								<th className="border-b border-r px-2 py-1 text-center font-semibold">Tek</th>
								<th className="border-b border-r px-2 py-1 text-center font-semibold">Jml</th>
								<th className="border-b border-r px-2 py-1 text-center font-semibold">L</th>
								<th className="border-b border-r px-2 py-1 text-center font-semibold">P</th>
								<th className="border-b px-2 py-1 text-center font-semibold">Jml</th>
							</tr>
						</thead>
						<tbody>
							{data.map((row, idx) => (
								<tr key={row.id ?? idx} className="border-b last:border-b-0 hover:bg-muted/30">
									<td className="border-r px-2.5 py-1.5 text-center text-muted-foreground">{idx + 1}</td>
									<td className="border-r px-3 py-1.5 font-medium whitespace-nowrap">{row.pendidikan ?? "-"}</td>
									<td className="border-r px-2 py-1.5 text-right tabular-nums">{row.nonGolongan ?? 0}</td>
									<td className="border-r px-2 py-1.5 text-right tabular-nums">{row.golonganA ?? 0}</td>
									<td className="border-r px-2 py-1.5 text-right tabular-nums">{row.golonganB ?? 0}</td>
									<td className="border-r px-2 py-1.5 text-right tabular-nums">{row.golonganC ?? 0}</td>
									<td className="border-r px-2 py-1.5 text-right tabular-nums">{row.golonganD ?? 0}</td>
									<td className="border-r px-2 py-1.5 text-right font-semibold tabular-nums">{row.jmlGolongan ?? 0}</td>
									<td className="border-r px-2 py-1.5 text-right tabular-nums">{row.kontrak ?? 0}</td>
									<td className="border-r px-2 py-1.5 text-right tabular-nums">{row.capeg ?? 0}</td>
									<td className="border-r px-2 py-1.5 text-right tabular-nums">{row.honorer ?? 0}</td>
									<td className="border-r px-2 py-1.5 text-right tabular-nums">{row.tetap ?? 0}</td>
									<td className="border-r px-2 py-1.5 text-right font-semibold tabular-nums">
										{row.jmlStatusPegawai ?? 0}
									</td>
									<td className="border-r px-2 py-1.5 text-right tabular-nums">{row.adm ?? 0}</td>
									<td className="border-r px-2 py-1.5 text-right tabular-nums">{row.pelayanan ?? 0}</td>
									<td className="border-r px-2 py-1.5 text-right tabular-nums">{row.teknik ?? 0}</td>
									<td className="border-r px-2 py-1.5 text-right font-semibold tabular-nums">
										{row.jmlUnitKerja ?? 0}
									</td>
									<td className="border-r px-2 py-1.5 text-right tabular-nums">{row.pria ?? 0}</td>
									<td className="border-r px-2 py-1.5 text-right tabular-nums">{row.wanita ?? 0}</td>
									<td className="px-2 py-1.5 text-right font-semibold tabular-nums">{row.jmlJenisKelamin ?? 0}</td>
								</tr>
							))}
						</tbody>
					</table>
				</div>
			)}
		</div>
	);
}
