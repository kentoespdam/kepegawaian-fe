"use client";

import { FileDown, Plus, Search, Upload } from "lucide-react";
import { useState } from "react";
import { ConfirmDeleteDialog } from "@/components/confirm-delete-dialog";
import { DataTable } from "@/components/data-table";
import { DataTablePagination } from "@/components/data-table-pagination";
import { FKCombobox } from "@/components/fk-combobox";
import { PeriodeSelect } from "@/components/periode-filter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { KPI_COLUMNS } from "@/config/penggajian/kpi.config";
import { useKpiList } from "@/hooks/penggajian/useKpiList";
import { useDeleteKpi } from "@/hooks/penggajian/useKpiMutations";
import { useAuth } from "@/hooks/useAuth";
import { useFkOptions } from "@/hooks/useFkOptions";
import { penggajianApi } from "@/lib/api/penggajian-client";
import { hasPermission } from "@/lib/auth/can";
import { PERMISSION } from "@/lib/auth/permissions";
import type { GajiKpiResponse } from "@/types/penggajian/kpi";
import { KpiFormDialog } from "./_components/kpi-form-dialog";
import { UploadKpiDialog } from "./_components/upload-kpi-dialog";

export function KpiClient() {
	const {
		year,
		month,
		periode,
		setYear,
		setMonth,
		page,
		size,
		search,
		organisasiId,
		sortBy,
		sortDirection,
		nav,
		query,
		pageView,
	} = useKpiList();

	const { permissions } = useAuth();
	const canWrite = hasPermission(permissions, PERMISSION.PENGGAJIAN_WRITE);
	const canDelete = hasPermission(permissions, PERMISSION.PENGGAJIAN_DELETE);
	const organisasiOpts = useFkOptions("organisasi");

	const [formOpen, setFormOpen] = useState(false);
	const [editingItem, setEditingItem] = useState<GajiKpiResponse | null>(null);
	const [uploadOpen, setUploadOpen] = useState(false);
	const [deletingItem, setDeletingItem] = useState<GajiKpiResponse | null>(null);

	const deleteMutation = useDeleteKpi();

	const handleOpenCreate = () => {
		setEditingItem(null);
		setFormOpen(true);
	};

	const handleOpenEdit = (item: GajiKpiResponse) => {
		setEditingItem(item);
		setFormOpen(true);
	};

	const handleDeleteConfirm = async () => {
		if (!deletingItem?.id) return;
		await deleteMutation.mutateAsync(deletingItem.id);
		setDeletingItem(null);
	};

	return (
		<div className="flex flex-col gap-4">
			{/* Page Header */}
			<div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
				<div>
					<h1 className="text-xl font-bold tracking-tight text-foreground">00. Input Data KPI</h1>
					<p className="text-sm text-muted-foreground">
						Kelola data Tunjangan Kinerja dan PPh 21 TER per pegawai sebelum proses gaji bulanan
					</p>
				</div>
			</div>

			{/* Filter and Action Toolbar */}
			<div className="flex flex-col gap-3 rounded-lg border bg-card p-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
				<div className="flex min-w-0 flex-1 flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
					<PeriodeSelect
						year={year}
						month={month}
						onYearChange={setYear}
						onMonthChange={setMonth}
						size="sm"
						className="w-full sm:w-auto"
					/>
					<div className="relative w-full sm:w-44">
						<Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
						<Input
							placeholder="Cari nama/NIPAM…"
							value={search}
							onChange={(e) => nav({ search: e.target.value || undefined, page: "1" })}
							className="h-11 w-full pl-8 text-xs"
						/>
					</div>
					<div className="w-full sm:w-52">
						<FKCombobox
							options={organisasiOpts}
							value={organisasiId}
							onChange={(v) => nav({ organisasiId: v ?? undefined, page: "1" })}
							placeholder="Semua Unit Kerja"
						/>
					</div>
				</div>

				<div className="flex flex-wrap items-center gap-2 max-sm:w-full max-sm:*:flex-1">
					<Button
						type="button"
						variant="outline"
						size="sm"
						onClick={() => penggajianApi.downloadKpiTemplate()}
						className="h-11 gap-1.5 text-xs"
					>
						<FileDown className="size-3.5" />
						Unduh Template
					</Button>
					{canWrite && (
						<>
							<Button
								type="button"
								variant="outline"
								size="sm"
								onClick={() => setUploadOpen(true)}
								className="h-11 gap-1.5 text-xs"
							>
								<Upload className="size-3.5" />
								Upload Excel
							</Button>
							<Button type="button" size="sm" onClick={handleOpenCreate} className="h-11 gap-1.5 text-xs">
								<Plus className="size-3.5" />
								Tambah Data
							</Button>
						</>
					)}
				</div>
			</div>

			{/* Main Data Table */}
			<DataTable
				columns={KPI_COLUMNS}
				data={pageView.rows}
				isLoading={query.isPending}
				isPlaceholder={query.isPlaceholderData}
				isError={query.isError}
				error={query.error}
				onRetry={() => query.refetch()}
				sortBy={sortBy}
				sortDirection={sortDirection}
				onSort={(key) => {
					if (sortBy === key) {
						nav({ sortDirection: sortDirection === "asc" ? "desc" : "asc" });
					} else {
						nav({ sortBy: key, sortDirection: "asc" });
					}
				}}
				onEdit={canWrite ? handleOpenEdit : undefined}
				onDelete={canDelete ? (item) => setDeletingItem(item) : undefined}
				getRowId={(item) => String(item.id ?? item.nipam ?? "")}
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

			{/* Form Dialog for Create & Edit */}
			<KpiFormDialog open={formOpen} onOpenChange={setFormOpen} initialData={editingItem} defaultPeriode={periode} />

			{/* Upload Excel Dialog */}
			<UploadKpiDialog
				open={uploadOpen}
				onOpenChange={setUploadOpen}
				periode={periode}
				onSuccess={() => query.refetch()}
			/>

			{/* Confirm Delete Dialog */}
			<ConfirmDeleteDialog
				open={!!deletingItem}
				onOpenChange={(v) => !v && setDeletingItem(null)}
				itemLabel={deletingItem ? `Data KPI NIPAM ${deletingItem.nipam}` : ""}
				onConfirm={handleDeleteConfirm}
			/>
		</div>
	);
}
