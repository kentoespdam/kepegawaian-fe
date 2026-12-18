import { LaporanTableState } from "@/components/laporan/laporan-ui";
import { formatPersen, type StatistikChartItem } from "./types";

interface StatistikTableProps {
	items: StatistikChartItem[];
	categoryHeader: string;
	showGenderColumns?: boolean;
}

export function StatistikTable({ items, categoryHeader, showGenderColumns = false }: StatistikTableProps) {
	if (items.length === 0) {
		return (
			<LaporanTableState
				variant="empty"
				message="Tidak ada data rekapitulasi."
				className="border-dashed bg-transparent"
			/>
		);
	}

	const totalLk = items.reduce((acc, item) => acc + (item.lakiLaki ?? 0), 0);
	const totalPr = items.reduce((acc, item) => acc + (item.perempuan ?? 0), 0);
	const grandTotal = items.reduce((acc, item) => acc + item.total, 0);

	return (
		<div className="min-w-0 max-h-[min(68vh,48rem)] overflow-auto rounded-lg border border-border">
			<table className="w-full border-collapse text-sm">
				<thead className="sticky top-0 z-10 bg-muted text-xs text-foreground">
					{showGenderColumns ? (
						<>
							<tr>
								<th rowSpan={2} className="border-b border-r border-border px-3 py-3 text-center font-semibold">
									NO
								</th>
								<th rowSpan={2} className="border-b border-r border-border px-3 py-3 text-center font-semibold">
									GOL.
								</th>
								<th rowSpan={2} className="border-b border-r border-border px-3 py-3 text-left font-semibold">
									PANGKAT
								</th>
								<th colSpan={2} className="border-b border-r border-border px-3 py-2 text-center font-semibold">
									JENIS KELAMIN
								</th>
								<th rowSpan={2} className="border-b border-border px-3 py-3 text-center font-semibold">
									TOTAL
								</th>
							</tr>
							<tr>
								<th className="border-b border-r border-border px-3 py-2 text-center font-semibold">LK</th>
								<th className="border-b border-r border-border px-3 py-2 text-center font-semibold">PR</th>
							</tr>
						</>
					) : (
						<tr>
							<th className="border-b border-r border-border px-3 py-3 text-center font-semibold">NO</th>
							<th className="border-b border-r border-border px-3 py-3 text-left font-semibold">{categoryHeader}</th>
							<th className="border-b border-r border-border px-3 py-3 text-right font-semibold">TOTAL</th>
							<th className="border-b border-border px-3 py-3 text-right font-semibold">PERSEN</th>
						</tr>
					)}
				</thead>
				<tbody>
					{items.map((item, idx) => {
						const pangkatLabel = item.shortLabel ? item.label.replace(`${item.shortLabel} - `, "") : item.label;

						return (
							<tr
								key={item.id}
								className="min-h-11 border-b border-border last:border-b-0 even:bg-muted/40 hover:bg-accent/60"
							>
								<td className="border-r border-border px-3 py-3 text-center text-muted-foreground tabular-nums">
									{idx + 1}
								</td>
								{showGenderColumns ? (
									<>
										<td className="border-r border-border px-3 py-3 text-center font-medium">
											{item.shortLabel ?? "—"}
										</td>
										<td className="border-r border-border px-3 py-3">{pangkatLabel}</td>
										<td className="border-r border-border px-3 py-3 text-right tabular-nums">{item.lakiLaki ?? 0}</td>
										<td className="border-r border-border px-3 py-3 text-right tabular-nums">{item.perempuan ?? 0}</td>
										<td className="px-3 py-3 text-right font-semibold tabular-nums">{item.total}</td>
									</>
								) : (
									<>
										<td className="border-r border-border px-3 py-3">{item.label}</td>
										<td className="border-r border-border px-3 py-3 text-right font-medium tabular-nums">
											{item.total}
										</td>
										<td className="px-3 py-3 text-right text-muted-foreground tabular-nums">
											{formatPersen(item.persen)}
										</td>
									</>
								)}
							</tr>
						);
					})}
				</tbody>
				<tfoot className="bg-muted/40 font-semibold">
					{showGenderColumns ? (
						<tr>
							<td colSpan={3} className="border-t border-r border-border px-3 py-3 text-right">
								Total Pegawai
							</td>
							<td className="border-t border-r border-border px-3 py-3 text-right tabular-nums">{totalLk}</td>
							<td className="border-t border-r border-border px-3 py-3 text-right tabular-nums">{totalPr}</td>
							<td className="border-t border-border px-3 py-3 text-right tabular-nums">{grandTotal}</td>
						</tr>
					) : (
						<tr>
							<td colSpan={2} className="border-t border-r border-border px-3 py-3 text-right">
								Total Pegawai
							</td>
							<td className="border-t border-r border-border px-3 py-3 text-right tabular-nums">{grandTotal}</td>
							<td className="border-t border-border px-3 py-3 text-right tabular-nums">100.0%</td>
						</tr>
					)}
				</tfoot>
			</table>
		</div>
	);
}
