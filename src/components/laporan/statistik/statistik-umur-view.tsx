import type { StatistikUmurCombinedResponse } from "@/types/laporan/kepegawaian";
import { StatistikBarChart } from "./statistik-bar-chart";
import { StatistikPieChart } from "./statistik-pie-chart";
import { StatistikTable } from "./statistik-table";
import { normalizeUmurItems, normalizeUmurRangeItems } from "./types";

interface StatistikUmurViewProps {
	data: StatistikUmurCombinedResponse;
}

export function StatistikUmurView({ data }: StatistikUmurViewProps) {
	const rangeItems = normalizeUmurRangeItems(data.range ?? []);
	const umurItems = normalizeUmurItems(data.umur ?? []);

	return (
		<div className="flex min-w-0 flex-col gap-4 sm:gap-5">
			<section className="flex min-w-0 flex-col gap-4 rounded-lg border border-border bg-card p-4 sm:gap-5 sm:p-5">
				<h2 className="text-base font-semibold">Statistik Berdasarkan Rentang Umur</h2>
				<div className="grid min-w-0 grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-12">
					<div className="min-w-0 xl:col-span-7">
						<StatistikBarChart items={rangeItems} />
					</div>
					<div className="min-w-0 xl:col-span-5">
						<StatistikTable items={rangeItems} categoryHeader="RENTANG UMUR" />
					</div>
				</div>
				<div className="border-t border-border pt-4 sm:pt-5">
					<StatistikPieChart items={rangeItems} title="Komposisi Pegawai Berdasarkan Rentang Umur" />
				</div>
			</section>

			<section className="flex min-w-0 flex-col gap-4 rounded-lg border border-border bg-card p-4 sm:gap-5 sm:p-5">
				<h2 className="text-base font-semibold">Statistik Berdasarkan Usia (Detail)</h2>
				<div className="grid min-w-0 grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2 xl:grid-cols-12">
					<div className="min-w-0 xl:col-span-7">
						<StatistikBarChart items={umurItems} />
					</div>
					<div className="min-w-0 xl:col-span-5">
						<StatistikTable items={umurItems} categoryHeader="USIA" />
					</div>
				</div>
			</section>
		</div>
	);
}
