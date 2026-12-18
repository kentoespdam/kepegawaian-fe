"use client";

import { Download, RefreshCw } from "lucide-react";
import { useState } from "react";
import { PegawaiOrganisasiTable } from "@/components/pegawai-organisasi-table";
import { ReprocessButton, VerifyButton } from "@/components/penggajian";
import { MONTH_OPTIONS, PeriodeSelect } from "@/components/periode-filter";
import { RincianGajiPanel } from "@/components/rincian-gaji-panel";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useBatchList } from "@/hooks/penggajian/useBatchList";
import { useBatchMasterList } from "@/hooks/penggajian/useBatchMasterList";
import { useVerifikasiFilters } from "@/hooks/penggajian/useVerifikasiFilters";
import type { GajiBatchRootResponse } from "@/types/penggajian/batch";

const STATUS_BADGE: Record<string, string> = {
	PENDING: "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-950/50 dark:text-amber-300",
	PROSES: "bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950/50 dark:text-blue-300",
	WAIT_VERIFICATION_PHASE_1:
		"bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-950/50 dark:text-purple-300",
	WAIT_VERIFICATION_PHASE_2:
		"bg-violet-100 text-violet-800 border-violet-300 dark:bg-violet-950/50 dark:text-violet-300",
	WAIT_APPROVAL: "bg-orange-100 text-orange-800 border-orange-300 dark:bg-orange-950/50 dark:text-orange-300",
	FINISHED: "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-950/50 dark:text-emerald-300",
	FAILED: "bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/50 dark:text-rose-300",
};

const STATUS_LABEL: Record<string, string> = {
	PENDING: "Menunggu",
	PROSES: "Diproses",
	WAIT_VERIFICATION_PHASE_1: "Verifikasi Tahap 1",
	WAIT_VERIFICATION_PHASE_2: "Verifikasi Tahap 2",
	WAIT_APPROVAL: "Menunggu Persetujuan",
	FINISHED: "Selesai",
	FAILED: "Gagal",
};

interface VerifikasiClientProps {
	userName?: string;
	jabatanName?: string;
}

export function VerifikasiClient({ userName, jabatanName }: VerifikasiClientProps) {
	const { year, setYear, month, setMonth, periode } = useVerifikasiFilters();
	const [selectedBatchMasterId, setSelectedBatchMasterId] = useState<number | null>(null);

	const { data: batches, isPending: isBatchPending, refetch: refetchBatch } = useBatchList({ periode });
	const batchList = Array.isArray(batches) ? batches : (batches?.content ?? []);
	const batch: GajiBatchRootResponse | undefined = batchList[0];

	const batchId = batch?.id ?? "";

	const {
		data: pegawaiList,
		isPending: isMasterPending,
		refetch: refetchMaster,
	} = useBatchMasterList(periode, "WAIT_VERIFICATION_PHASE_1");

	const selectedPegawai = pegawaiList
		? (pegawaiList.find((p) => p.id === selectedBatchMasterId) ?? pegawaiList[0] ?? null)
		: null;

	const handleRefresh = () => {
		refetchBatch();
		refetchMaster();
	};

	const canVerify1 = batch?.status === "WAIT_VERIFICATION_PHASE_1";
	const canReprocess = batch?.status === "WAIT_VERIFICATION_PHASE_1" || batch?.status === "FAILED";

	const currentMonthLabel = MONTH_OPTIONS.find((opt) => opt.value === month)?.label ?? month;

	return (
		<div className="flex flex-col gap-4">
			{/* Header Title */}
			<div>
				<h1 className="text-xl font-bold tracking-tight text-foreground">
					02. Verifikasi Gapok, Tunjangan &amp; Potongan
				</h1>
				<p className="text-sm text-muted-foreground">Verifikasi rincian penghasilan dan potongan pegawai</p>
			</div>

			{/* Top Action & Filter Toolbar */}
			<div className="flex flex-col gap-3 rounded-lg border bg-card p-3 shadow-xs md:flex-row md:items-center md:justify-between md:p-4">
				<div className="flex min-w-0 flex-wrap items-center gap-2 max-sm:w-full">
					<PeriodeSelect
						label="Periode Gaji"
						required
						month={month}
						year={year}
						onMonthChange={setMonth}
						onYearChange={setYear}
						size="sm"
						className="w-full sm:w-auto"
					/>

					<Button
						variant="outline"
						size="sm"
						onClick={handleRefresh}
						disabled={isBatchPending || isMasterPending}
						className="h-11 text-xs font-semibold gap-1.5 max-sm:w-full"
						title="Segarkan Data"
					>
						<RefreshCw className={`size-3.5 ${isBatchPending || isMasterPending ? "animate-spin" : ""}`} />
						Refresh
					</Button>
				</div>

				{/* Batch Status & Actions */}
				<div className="flex flex-wrap items-center gap-2 max-sm:w-full sm:justify-end">
					{batch && (
						<div className="flex items-center gap-2 mr-2">
							<span
								className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${
									(batch.status && STATUS_BADGE[batch.status]) ?? "bg-muted text-muted-foreground"
								}`}
							>
								{(batch.status && STATUS_LABEL[batch.status]) ?? batch.status}
							</span>
							<span className="text-xs text-muted-foreground font-mono">
								{batch.totalPegawai ?? pegawaiList?.length ?? 0} Pegawai
							</span>
						</div>
					)}

					<Button
						variant="outline"
						size="sm"
						disabled={!batchId}
						onClick={() => {
							if (batchId) {
								window.open(`/api/proxy/penggajian/batch/master/download/table-gaji/${batchId}`, "_blank");
							}
						}}
						className="h-11 text-xs font-semibold gap-1.5"
					>
						<Download className="size-3.5" />
						Download
					</Button>

					{canReprocess && (
						<ReprocessButton
							batchId={batchId}
							variant="outline"
							onSuccess={handleRefresh}
							confirmDescription={
								<>
									Apakah Anda yakin ingin memproses ulang batch penggajian periode{" "}
									<strong>
										{currentMonthLabel} {year}
									</strong>
									? Tindakan ini akan mengembalikan status batch ke tahap sebelumnya untuk pemrosesan ulang.
								</>
							}
							className="h-11 text-xs font-semibold gap-1.5 text-destructive border-destructive/30 hover:bg-destructive/10"
						/>
					)}

					<VerifyButton
						batchId={batchId}
						nama={userName}
						jabatan={jabatanName ?? "Manager SDM"}
						label="Verifikasi Tahap 1"
						confirmTitle="Verifikasi Batch (Tahap 1)"
						confirmDescription={
							<>
								Apakah Anda yakin ingin memverifikasi batch penggajian periode{" "}
								<strong>
									{currentMonthLabel} {year}
								</strong>
								? Setelah diverifikasi, batch akan beralih ke tahap 03 (Tambah Komponen Gaji).
							</>
						}
						disabled={!canVerify1}
						onSuccess={handleRefresh}
					/>
				</div>
			</div>

			{isBatchPending ? (
				<div className="space-y-3">
					<Skeleton className="h-20 w-full rounded-lg" />
					<Skeleton className="h-96 w-full rounded-lg" />
				</div>
			) : !batch ? (
				<div className="rounded-lg border border-dashed p-12 text-center text-muted-foreground bg-card">
					<p className="text-base font-semibold">Belum ada proses gaji untuk periode ini</p>
					<p className="text-sm mt-1 text-muted-foreground/80">
						Silakan buat proses gaji baru pada menu 01. Proses Gaji Bulanan untuk periode {periode}.
					</p>
				</div>
			) : (
				<div className="flex flex-col lg:flex-row gap-4 items-start">
					{/* Tabel Utama Pegawai (Shared Global Component) */}
					<PegawaiOrganisasiTable
						pegawaiList={pegawaiList}
						isPending={isMasterPending}
						periodeLabel={`${currentMonthLabel} ${year}`}
						selectedBatchMasterId={selectedBatchMasterId ?? selectedPegawai?.id ?? null}
						onSelectRow={(id) => setSelectedBatchMasterId(id)}
						variant="verifikasi"
					/>

					{/* Panel Rincian Gaji (Shared Global Component) */}
					<RincianGajiPanel selectedPegawai={selectedPegawai} canEdit={false} />
				</div>
			)}
		</div>
	);
}
