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
		<div className="flex flex-col gap-8">
			<section className="flex flex-col gap-6 rounded-xl border bg-card p-5">
				<h2 className="text-base font-semibold">Statistik Berdasarkan Rentang Umur</h2>
				<div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
					<div className="lg:col-span-7">
						<StatistikBarChart items={rangeItems} />
					</div>
					<div className="lg:col-span-5">
						<StatistikTable items={rangeItems} categoryHeader="RENTANG UMUR" />
					</div>
				</div>
				<div className="border-t pt-5">
					<StatistikPieChart items={rangeItems} title="Komposisi Pegawai Berdasarkan Rentang Umur" />
				</div>
			</section>

			<section className="flex flex-col gap-6 rounded-xl border bg-card p-5">
				<h2 className="text-base font-semibold">Statistik Berdasarkan Usia (Detail)</h2>
				<div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
					<div className="lg:col-span-7">
						<StatistikBarChart items={umurItems} />
					</div>
					<div className="lg:col-span-5">
						<StatistikTable items={umurItems} categoryHeader="USIA" />
					</div>
				</div>
			</section>
		</div>
	);
}
