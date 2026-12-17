"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { DataTable } from "@/components/data-table";
import { DataTablePagination } from "@/components/data-table-pagination";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useAuth } from "@/hooks/useAuth";
import { TABS, useDataPegawai } from "@/hooks/useDataPegawai";
import { hasPermission } from "@/lib/auth/can";
import { PERMISSION } from "@/lib/auth/permissions";
import type { PegawaiTableResponse } from "@/types/pegawai/pegawai";
import type { BiodataQuery } from "@/types/profil/biodata";
import { DataPegawaiToolbar } from "./data-pegawai-toolbar";
import { SheetEditGaji } from "./edit-gaji-sheet";
import { SheetEditProfil } from "./edit-profil-sheet";
import { RingkasanPanel } from "./ringkasan-panel";

const pegawaiColumns = [
	{
		id: "nipam",
		header: "NIPAM",
		sortable: true,
		primary: true,
		cell: (i: PegawaiTableResponse) => String(i.nipam ?? ""),
	},
	// Kolom teks panjang dibiarkan turun baris agar seluruh tabel muat di panel kiri
	// tanpa scroll horizontal, termasuk saat panel Ringkasan terbuka.
	{ id: "nama", header: "Nama", sortable: true, wrap: true, cell: (i: PegawaiTableResponse) => String(i.nama ?? "") },
	{
		id: "organisasi",
		header: "Organisasi",
		wrap: true,
		cell: (i: PegawaiTableResponse) => String(i.organisasi?.nama ?? ""),
	},
	{ id: "jabatan", header: "Jabatan", wrap: true, cell: (i: PegawaiTableResponse) => String(i.jabatan?.nama ?? "") },
	{ id: "profesi", header: "Profesi", wrap: true, cell: (i: PegawaiTableResponse) => String(i.profesi?.nama ?? "") },
	{ id: "golongan", header: "Golongan/Pangkat", cell: (i: PegawaiTableResponse) => String(i.pangkatGolongan ?? "") },
	{ id: "statusPegawai", header: "Status Pegawai", cell: (i: PegawaiTableResponse) => String(i.statusPegawai ?? "") },
] as const;

const biodataColumns = [
	{ id: "nik", header: "NIK", sortable: true, primary: true, cell: (i: BiodataQuery) => String(i.nik ?? "") },
	{ id: "nama", header: "Nama", sortable: true, cell: (i: BiodataQuery) => String(i.nama ?? "") },
	{ id: "jenisKelamin", header: "Jenis Kelamin", cell: (i: BiodataQuery) => String(i.jenisKelamin ?? "") },
	{ id: "pendidikan", header: "Pendidikan", cell: (i: BiodataQuery) => String(i.pendidikanTerakhir?.nama ?? "") },
] as const;

export function DataPegawaiClient() {
	const router = useRouter();
	const { permissions } = useAuth();
	const canWrite = hasPermission(permissions, PERMISSION.PEGAWAI_WRITE);
	const canReadProfil = hasPermission(permissions, PERMISSION.PROFIL_READ);
	const visibleTabs = canReadProfil ? TABS : TABS.filter((t) => t.id !== "nonpegawai");
	const [editProfilId, setEditProfilId] = useState<string | null>(null);
	const [editGajiId, setEditGajiId] = useState<string | null>(null);

	const {
		tab,
		page,
		size,
		sortBy,
		sortDir,
		filterValues,
		hasActiveFilter,
		selectedId,
		setSelectedId,
		query,
		ringkasanQuery,
		pageView,
		nav,
		onFilterChange,
		onReset,
	} = useDataPegawai();

	const isPegawaiTab = tab !== "nonpegawai";
	const getRowId = (i: unknown) => String((i as { id?: number; nik?: string }).id ?? (i as { nik?: string }).nik ?? "");

	return (
		<div>
			<div className="flex gap-1 mb-4 border-b">
				{visibleTabs.map((t) => (
					<button
						key={t.id}
						type="button"
						onClick={() => nav({ tab: t.id, page: "1" })}
						className={`px-4 py-2 text-sm font-medium -mb-px border-b-2 transition-colors ${
							tab === t.id
								? "border-primary text-foreground"
								: "border-transparent text-muted-foreground hover:text-foreground"
						}`}
					>
						{t.label}
					</button>
				))}
			</div>
			<div className="flex flex-col lg:flex-row gap-4">
				<div className="lg:flex-1 min-w-0">
					<DataTable
						toolbar={
							<DataPegawaiToolbar
								values={filterValues}
								onFilterChange={onFilterChange}
								onReset={onReset}
								hasActive={hasActiveFilter}
								onAddClick={canWrite ? () => router.push("/kepegawaian/data/tambah") : undefined}
							/>
						}
						columns={(isPegawaiTab ? pegawaiColumns : biodataColumns) as never}
						data={(pageView.rows as never[]) ?? []}
						isLoading={query.isPending}
						isPlaceholder={query.isPlaceholderData}
						isError={query.isError}
						error={query.error}
						onRetry={() => query.refetch()}
						sortBy={sortBy}
						sortDirection={sortDir}
						onSort={(key) => {
							if (sortBy === key) nav({ sortDirection: sortDir === "asc" ? "desc" : "asc" });
							else nav({ sortBy: key, sortDirection: "asc" });
						}}
						{...(isPegawaiTab
							? {
									onRowClick: (i: never) => setSelectedId(getRowId(i)),
									selectedRowId: selectedId ?? undefined,
								}
							: {})}
						getRowId={getRowId}
						pagination={
							<DataTablePagination
								page={page}
								size={size}
								total={pageView.total}
								totalPages={pageView.totalPages}
								first={pageView.first}
								last={pageView.last}
								onPageChange={(p) => nav({ page: String(p) })}
								onSizeChange={(s) => nav({ size: String(s), page: "1" })}
							/>
						}
					/>
				</div>
				{/* Ringkasan dibuka sebagai drawer, bukan panel di samping. Panel samping mengambil
				    ±336px sehingga tabel 7 kolom melebar dan perlu scroll horizontal. */}
				{isPegawaiTab && (
					<Sheet
						open={!!selectedId}
						onOpenChange={(v) => {
							if (!v) setSelectedId(null);
						}}
					>
						<SheetContent className="sm:max-w-140 flex flex-col gap-0 p-0">
							<SheetHeader className="shrink-0">
								<SheetTitle>Ringkasan Data Karyawan</SheetTitle>
							</SheetHeader>
							<div className="flex-1 overflow-y-auto px-4 pb-6">
								<RingkasanPanel
									selectedId={selectedId}
									isPending={ringkasanQuery.isPending}
									isError={ringkasanQuery.isError}
									error={ringkasanQuery.error}
									data={ringkasanQuery.data}
									onRetry={() => ringkasanQuery.refetch()}
									onEditProfil={canWrite ? () => setEditProfilId(String(selectedId)) : undefined}
									onEditGaji={canWrite ? () => setEditGajiId(String(selectedId)) : undefined}
									onRiwayat={
										selectedId ? () => router.push(`/kepegawaian/data/${selectedId}/riwayat/mutasi`) : undefined
									}
									onPendukung={
										selectedId ? () => router.push(`/kepegawaian/data/${selectedId}/pendukung/pendidikan`) : undefined
									}
								/>
							</div>
						</SheetContent>
					</Sheet>
				)}
			</div>
			<SheetEditProfil pegawaiId={editProfilId} onClose={() => setEditProfilId(null)} />
			<SheetEditGaji pegawaiId={editGajiId} onClose={() => setEditGajiId(null)} />
		</div>
	);
}
