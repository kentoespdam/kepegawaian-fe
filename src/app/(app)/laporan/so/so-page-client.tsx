"use client";

import dynamic from "next/dynamic";
import { LaporanFilterField, LaporanPageHeader, LaporanTableState } from "@/components/laporan/laporan-ui";
import { useLaporanSo } from "@/hooks/laporan/useLaporanSo";
import { type SoMaxLevel, useSoMaxLevelUrl } from "@/hooks/laporan/useSoMaxLevelUrl";
import { SoChartSkeleton } from "./so-page-skeleton";

const OrgChartView = dynamic(() => import("@/components/laporan/org-chart").then((mod) => mod.OrgChartView), {
	ssr: false,
	loading: () => <SoChartSkeleton />,
});

export function SoPageClient() {
	const { maxLevel, setMaxLevel } = useSoMaxLevelUrl();
	const { data, isLoading, isError, error, refetch } = useLaporanSo({
		maxLevel,
		format: "flat",
	});

	return (
		<div className="min-w-0 space-y-5">
			<LaporanPageHeader
				title="Struktur organisasi"
				description="Hierarki jabatan dan pejabat aktif Perumdam Tirta Satria"
				actions={
					<LaporanFilterField
						id="maxLevelSelect"
						label="Tampilkan hingga"
						value={maxLevel}
						onChange={(value) => setMaxLevel(Number(value) as SoMaxLevel)}
						options={[
							{ value: "2", label: "Direksi (level 1–2)" },
							{ value: "5", label: "Manajer (level 1–5)" },
							{ value: "6", label: "Supervisor (level 1–6)" },
							{ value: "7", label: "Seluruh karyawan dan staf (level 1–7)" },
						]}
						className="w-full sm:w-80"
						controlClassName="sm:w-full sm:min-w-0"
					/>
				}
			/>

			{isLoading && <SoChartSkeleton />}

			{isError && (
				<LaporanTableState
					variant="error"
					message={`Gagal memuat data struktur organisasi: ${error instanceof Error ? error.message : "Terjadi kesalahan saat memproses data"}`}
					onRetry={() => refetch()}
				/>
			)}

			{!isLoading && !isError && (!data || data.length === 0) && (
				<LaporanTableState
					variant="empty"
					message="Belum ada struktur organisasi. Coba pilih kedalaman struktur lainnya."
				/>
			)}

			{!isLoading && !isError && data && data.length > 0 && (
				<OrgChartView data={data} onRefresh={() => refetch()} isLoading={isLoading} />
			)}
		</div>
	);
}
