"use client";

import { LaporanExportButton, LaporanPageHeader, LaporanTableState } from "@/components/laporan/laporan-ui";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAsyncReportExport } from "@/hooks/laporan/useAsyncReportExport";
import { useLaporanDuk } from "@/hooks/laporan/useLaporanDuk";
import { formatDateDottedFull } from "@/lib/date";
import type { DukResponse } from "@/types/laporan/kepegawaian";

const COLUMN_NUMBERS = Array.from({ length: 16 }, (_, i) => i + 1);

export function DukPageClient() {
	const { data: list, isLoading, isError, error, refetch } = useLaporanDuk();
	const { exportReport, isExporting } = useAsyncReportExport();

	const handleExport = () => {
		exportReport({
			endpoint: "/api/proxy/laporan/kepegawaian/duk/export",
			reportName: "Laporan DUK",
		});
	};

	const currentMonthYear = new Date().toLocaleDateString("id-ID", { month: "long", year: "numeric" });

	return (
		<div className="min-w-0 space-y-5">
			<LaporanPageHeader
				title="Daftar Urut Kepangkatan (DUK)"
				description="Rekapitulasi Daftar Urut Kepangkatan (DUK) pegawai berdasarkan golongan, masa kerja, dan pendidikan."
				actions={<LaporanExportButton onClick={handleExport} loading={isExporting} icon="file-spreadsheet" />}
			/>

			<Card>
				<CardHeader className="border-b pb-4 text-center">
					<CardTitle className="text-lg font-semibold">DAFTAR URUTAN KEPANGKATAN</CardTitle>
					<CardDescription className="text-xs tracking-wide uppercase">Periode: {currentMonthYear}</CardDescription>
				</CardHeader>
				<CardContent className="p-0">
					{isLoading ? (
						<LaporanTableState variant="loading" message="Memuat laporan DUK..." className="rounded-none border-0" />
					) : isError ? (
						<LaporanTableState
							variant="error"
							message={`Gagal memuat data DUK: ${error instanceof Error ? error.message : "Terjadi kesalahan"}`}
							onRetry={() => refetch()}
							className="rounded-none border-0"
						/>
					) : !list || list.length === 0 ? (
						<LaporanTableState
							variant="empty"
							message="Tidak ada data laporan DUK."
							className="rounded-none border-0"
						/>
					) : (
						<div className="min-w-0 max-h-[min(68vh,48rem)] overflow-auto">
							<table className="w-full border-collapse text-sm">
								<thead className="sticky top-0 z-10 bg-muted text-xs text-foreground">
									<tr className="border-b text-center font-semibold">
										<th rowSpan={2} className="border px-3 py-2.5 w-10">
											NO
										</th>
										<th rowSpan={2} className="border px-3 py-2.5 min-w-35 text-left">
											NAMA
										</th>
										<th rowSpan={2} className="border px-3 py-2.5 min-w-25">
											NIPAM
										</th>
										<th colSpan={3} className="border px-3 py-2.5">
											GOLONGAN
										</th>
										<th colSpan={2} className="border px-3 py-2.5">
											JABATAN
										</th>
										<th colSpan={3} className="border px-3 py-2.5">
											MASA KERJA KESELURUHAN
										</th>
										<th colSpan={3} className="border px-3 py-2.5">
											PENDIDIKAN
										</th>
										<th rowSpan={2} className="border px-3 py-2.5 w-16">
											USIA
										</th>
										<th rowSpan={2} className="border px-3 py-2.5 w-24">
											STATUS
										</th>
									</tr>
									<tr className="border-b text-center font-medium">
										<th className="border px-3 py-2.5">GOL.</th>
										<th className="border px-3 py-2.5">PANGKAT</th>
										<th className="border px-3 py-2.5">TMT</th>
										<th className="border px-3 py-2.5">NAMA</th>
										<th className="border px-3 py-2.5">TMT</th>
										<th className="border px-3 py-2.5">MULAI KERJA</th>
										<th className="border px-3 py-2.5">THN</th>
										<th className="border px-3 py-2.5">BLN</th>
										<th className="border px-3 py-2.5">NAMA</th>
										<th className="border px-3 py-2.5">LULUS THN</th>
										<th className="border px-3 py-2.5">TINGKAT</th>
									</tr>
									<tr className="border-b text-center text-xs text-muted-foreground tabular-nums">
										{COLUMN_NUMBERS.map((colNum) => (
											<th key={colNum} className="border px-3 py-2">
												{colNum}
											</th>
										))}
									</tr>
								</thead>
								<tbody>
									{list.map((item: DukResponse, idx: number) => (
										<tr
											key={`${item.nipam ?? "duk"}-${item.nama ?? ""}`}
											className="min-h-11 even:bg-muted/40 hover:bg-accent/60"
										>
											<td className="border px-3 py-3 text-center tabular-nums">{idx + 1}</td>
											<td className="border px-3 py-3 font-medium whitespace-nowrap">{item.nama ?? "—"}</td>
											<td className="border px-3 py-3 text-center tabular-nums whitespace-nowrap">
												{item.nipam ?? "—"}
											</td>
											<td className="border px-3 py-3 text-center">{item.golongan ?? "—"}</td>
											<td className="border px-3 py-3 whitespace-nowrap">{item.pangkat ?? "—"}</td>
											<td className="border px-3 py-3 text-center tabular-nums whitespace-nowrap">
												{formatDateDottedFull(item.tmtGolongan)}
											</td>
											<td className="border px-3 py-3 whitespace-nowrap">{item.namaJabatan ?? "—"}</td>
											<td className="border px-3 py-3 text-center tabular-nums whitespace-nowrap">
												{formatDateDottedFull(item.tmtJabatan)}
											</td>
											<td className="border px-3 py-3 text-center tabular-nums whitespace-nowrap">
												{formatDateDottedFull(item.tmtKerja)}
											</td>
											<td className="border px-3 py-3 text-center tabular-nums">{item.mkTahun ?? "—"}</td>
											<td className="border px-3 py-3 text-center tabular-nums">{item.mkBulan ?? "—"}</td>
											<td className="border px-3 py-3 whitespace-nowrap">{item.jurusan ?? "—"}</td>
											<td className="border px-3 py-3 text-center tabular-nums">{item.tahunLulus ?? "—"}</td>
											<td className="border px-3 py-3 text-center whitespace-nowrap">
												{item.tingkatPendidikan ?? "—"}
											</td>
											<td className="border px-3 py-3 text-center tabular-nums">{item.usia ?? "—"}</td>
											<td className="border px-3 py-3 text-center whitespace-nowrap">{item.statusPegawai ?? "—"}</td>
										</tr>
									))}
								</tbody>
							</table>
						</div>
					)}
				</CardContent>
			</Card>
		</div>
	);
}
