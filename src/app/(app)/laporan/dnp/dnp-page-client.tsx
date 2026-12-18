"use client";

import { Fragment } from "react";
import { LaporanExportButton, LaporanPageHeader, LaporanTableState } from "@/components/laporan/laporan-ui";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAsyncReportExport } from "@/hooks/laporan/useAsyncReportExport";
import { useLaporanDnp } from "@/hooks/laporan/useLaporanDnp";
import { formatDateDottedFull } from "@/lib/date";
import type { DnpResponse } from "@/types/laporan/kepegawaian";

export interface DnpItemWithIndex {
	item: DnpResponse;
	groupIndex: number;
}

export interface DnpGroup {
	organisasi: string;
	sortOrder: number;
	items: DnpItemWithIndex[];
}

export function getOrgSortOrder(org: string): number {
	const match = org.trim().match(/^(\d{1,2})/);
	return match ? Number.parseInt(match[1], 10) : Number.MAX_SAFE_INTEGER;
}

export function formatOrgGroupName(org: string): string {
	const trimmed = org.trim();
	const cleaned = trimmed.replace(/^\d{1,2}[\s.-]*/, "").trim();
	return cleaned || trimmed;
}

export function formatDnpDate(date: unknown): string {
	return formatDateDottedFull(date);
}

export function groupDnpByOrganisasi(list: DnpResponse[]): DnpGroup[] {
	const groupMap = new Map<string, { organisasi: string; sortOrder: number; rawItems: DnpResponse[] }>();

	for (const item of list) {
		const rawOrg = item.orgGroup?.trim() || item.kodeOrganisasi?.trim() || "LAINNYA";
		const displayName = formatOrgGroupName(rawOrg);
		let group = groupMap.get(displayName);
		if (!group) {
			group = {
				organisasi: displayName,
				sortOrder: getOrgSortOrder(rawOrg),
				rawItems: [],
			};
			groupMap.set(displayName, group);
		}
		group.rawItems.push(item);
	}

	const groups = Array.from(groupMap.values());
	groups.sort((a, b) => a.sortOrder - b.sortOrder);

	return groups.map((g) => {
		const sortedItems = [...g.rawItems].sort((a, b) => {
			const levelA = a.levelJabatan ?? Number.MAX_SAFE_INTEGER;
			const levelB = b.levelJabatan ?? Number.MAX_SAFE_INTEGER;
			return levelA - levelB;
		});

		return {
			organisasi: g.organisasi,
			sortOrder: g.sortOrder,
			items: sortedItems.map((item, idx) => ({
				item,
				groupIndex: idx + 1,
			})),
		};
	});
}

export function DnpPageClient() {
	const { data: list, isLoading, isError, error, refetch } = useLaporanDnp();
	const { exportReport, isExporting } = useAsyncReportExport();

	const handleExport = () => {
		exportReport({
			endpoint: "/api/proxy/laporan/kepegawaian/dnp/export",
			reportName: "Laporan DNP",
		});
	};

	const currentMonthYear = new Date().toLocaleDateString("id-ID", { month: "long", year: "numeric" });
	const groups = list ? groupDnpByOrganisasi(list) : [];
	let globalIndex = 0;

	return (
		<div className="min-w-0 space-y-5">
			<LaporanPageHeader
				title="Daftar Nominatif Pegawai (DNP)"
				description="Rekapitulasi Daftar Nominatif Pegawai (DNP) berdasarkan struktur organisasi, jabatan, dan masa kerja."
				actions={<LaporanExportButton onClick={handleExport} loading={isExporting} icon="file-spreadsheet" />}
			/>

			<Card>
				<CardHeader className="border-b pb-4 text-center">
					<CardTitle className="text-lg font-semibold">DAFTAR NOMINATIF PEGAWAI</CardTitle>
					<CardDescription className="text-xs font-semibold tracking-wide text-foreground uppercase">
						BULAN: {currentMonthYear}
					</CardDescription>
				</CardHeader>
				<CardContent className="p-0">
					{isLoading ? (
						<LaporanTableState variant="loading" message="Memuat laporan DNP..." className="rounded-none border-0" />
					) : isError ? (
						<LaporanTableState
							variant="error"
							message={`Gagal memuat data DNP: ${error instanceof Error ? error.message : "Terjadi kesalahan"}`}
							onRetry={() => refetch()}
							className="rounded-none border-0"
						/>
					) : !list || list.length === 0 ? (
						<LaporanTableState
							variant="empty"
							message="Tidak ada data laporan DNP."
							className="rounded-none border-0"
						/>
					) : (
						<div className="min-w-0 max-h-[min(68vh,48rem)] overflow-auto">
							<table className="w-full border-collapse text-sm">
								<thead className="sticky top-0 z-10 bg-muted text-xs text-foreground">
									<tr className="bg-muted/70 text-center font-semibold border-b">
										<th rowSpan={3} colSpan={2} className="border px-3 py-3 w-16">
											NO
										</th>
										<th rowSpan={3} className="border px-3 py-3 text-left min-w-36">
											NAMA
										</th>
										<th rowSpan={3} className="border px-3 py-3 min-w-24">
											NIPAM
										</th>
										<th rowSpan={3} className="border px-3 py-3 text-left min-w-36">
											JABATAN
										</th>
										<th rowSpan={3} className="border px-3 py-3 min-w-20">
											TMT JABATAN
										</th>
										<th rowSpan={3} className="border px-3 py-3 text-left min-w-28">
											PANGKAT
										</th>
										<th rowSpan={3} className="border px-3 py-3 min-w-12">
											GOL.
										</th>
										<th rowSpan={3} className="border px-3 py-3 min-w-20">
											TMT
										</th>
										<th colSpan={2} rowSpan={2} className="border px-3 py-2.5">
											<div>MASA KERJA</div>
											<div className="font-normal text-xs">GOL. TERAKHIR</div>
										</th>
										<th colSpan={3} className="border px-3 py-2.5">
											MASA KERJA
										</th>
										<th rowSpan={3} className="border px-3 py-3 text-left min-w-36">
											PENDIDIKAN
										</th>
										<th rowSpan={3} className="border px-3 py-3 text-left min-w-36">
											TEMPAT/TGL. LAHIR
										</th>
									</tr>
									<tr className="bg-muted/60 text-center font-medium border-b">
										<th rowSpan={2} className="border px-3 py-2.5 min-w-20">
											MULAI BEKERJA
										</th>
										<th colSpan={2} className="border px-3 py-2.5">
											SELURUH
										</th>
									</tr>
									<tr className="bg-muted/50 text-center font-medium border-b">
										<th className="border p-1 w-10">TH</th>
										<th className="border p-1 w-10">BLN</th>
										<th className="border p-1 w-10">TH</th>
										<th className="border p-1 w-10">BLN</th>
									</tr>
									<tr className="border-b text-center text-xs text-muted-foreground tabular-nums">
										<th className="border px-3 py-2"></th>
										<th className="border px-3 py-2">1</th>
										<th className="border px-3 py-2">2</th>
										<th className="border px-3 py-2">3</th>
										<th className="border px-3 py-2">4</th>
										<th className="border px-3 py-2">5</th>
										<th className="border px-3 py-2">6</th>
										<th className="border px-3 py-2">7</th>
										<th className="border px-3 py-2">8</th>
										<th colSpan={2} className="border px-3 py-2">
											9
										</th>
										<th className="border px-3 py-2">10</th>
										<th colSpan={2} className="border px-3 py-2">
											11
										</th>
										<th className="border px-3 py-2">12</th>
										<th className="border px-3 py-2">13</th>
									</tr>
								</thead>
								<tbody>
									{groups.map((group) => (
										<Fragment key={group.organisasi}>
											<tr className="bg-muted/50 font-semibold">
												<td className="border px-3 py-3"></td>
												<td colSpan={15} className="border px-3 py-3 text-left font-semibold uppercase">
													{group.organisasi}
												</td>
											</tr>
											{group.items.map(({ item, groupIndex: grpIdx }) => {
												globalIndex += 1;
												const currentGlobal = globalIndex;
												return (
													<tr
														key={`${item.nipam ?? "dnp"}-${currentGlobal}`}
														className="min-h-11 even:bg-muted/40 hover:bg-accent/60"
													>
														<td className="border px-3 py-3 text-center tabular-nums">{currentGlobal}</td>
														<td className="border px-3 py-3 text-center tabular-nums">{grpIdx}</td>
														<td className="border px-3 py-3 font-medium whitespace-nowrap">{item.nama ?? "—"}</td>
														<td className="border px-3 py-3 text-center tabular-nums whitespace-nowrap">
															{item.nipam ?? "—"}
														</td>
														<td className="border px-3 py-3 whitespace-nowrap">{item.namaJabatan ?? "—"}</td>
														<td className="border px-3 py-3 text-center whitespace-nowrap">
															{formatDnpDate(item.tmtJabatan)}
														</td>
														<td className="border px-3 py-3 whitespace-nowrap">{item.pangkat ?? "—"}</td>
														<td className="border px-3 py-3 text-center">{item.golongan ?? "—"}</td>
														<td className="border px-3 py-3 text-center whitespace-nowrap">
															{formatDnpDate(item.tmtGolongan)}
														</td>
														<td className="border px-3 py-3 text-center tabular-nums">{item.mkgTahun ?? "—"}</td>
														<td className="border px-3 py-3 text-center tabular-nums">{item.mkgBulan ?? "—"}</td>
														<td className="border px-3 py-3 text-center whitespace-nowrap">
															{formatDnpDate(item.tmtKerja)}
														</td>
														<td className="border px-3 py-3 text-center tabular-nums">{item.mkTahun ?? "—"}</td>
														<td className="border px-3 py-3 text-center tabular-nums">{item.mkBulan ?? "—"}</td>
														<td className="border px-3 py-3 whitespace-nowrap">{item.pendidikan ?? "—"}</td>
														<td className="border px-3 py-3 whitespace-nowrap">{item.ttl ?? "—"}</td>
													</tr>
												);
											})}
										</Fragment>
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
