import { formatPersen, type StatistikChartItem } from "./types";

interface StatistikTableProps {
	items: StatistikChartItem[];
	categoryHeader: string;
	showGenderColumns?: boolean;
}

export function StatistikTable({ items, categoryHeader, showGenderColumns = false }: StatistikTableProps) {
	if (items.length === 0) {
		return (
			<div className="flex h-48 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
				Tidak ada data rekapitulasi.
			</div>
		);
	}

	const totalLk = items.reduce((acc, item) => acc + (item.lakiLaki ?? 0), 0);
	const totalPr = items.reduce((acc, item) => acc + (item.perempuan ?? 0), 0);
	const grandTotal = items.reduce((acc, item) => acc + item.total, 0);

	return (
		<div className="overflow-x-auto rounded-lg border">
			<table className="w-full border-collapse text-xs">
				<thead className="bg-muted/60 text-foreground">
					{showGenderColumns ? (
						<>
							<tr>
								<th rowSpan={2} className="border-b border-r px-2.5 py-2 text-center font-semibold">
									NO
								</th>
								<th rowSpan={2} className="border-b border-r px-2.5 py-2 text-center font-semibold">
									GOL.
								</th>
								<th rowSpan={2} className="border-b border-r px-3 py-2 text-left font-semibold">
									PANGKAT
								</th>
								<th colSpan={2} className="border-b border-r px-2.5 py-1.5 text-center font-semibold">
									JENIS KELAMIN
								</th>
								<th rowSpan={2} className="border-b px-2.5 py-2 text-center font-semibold">
									TOTAL
								</th>
							</tr>
							<tr>
								<th className="border-b border-r px-2.5 py-1 text-center font-semibold">LK</th>
								<th className="border-b border-r px-2.5 py-1 text-center font-semibold">PR</th>
							</tr>
						</>
					) : (
						<tr>
							<th className="border-b border-r px-2.5 py-2 text-center font-semibold">NO</th>
							<th className="border-b border-r px-3 py-2 text-left font-semibold">{categoryHeader}</th>
							<th className="border-b border-r px-2.5 py-2 text-right font-semibold">TOTAL</th>
							<th className="border-b px-2.5 py-2 text-right font-semibold">PERSEN</th>
						</tr>
					)}
				</thead>
				<tbody>
					{items.map((item, idx) => {
						const pangkatLabel = item.shortLabel ? item.label.replace(`${item.shortLabel} - `, "") : item.label;

						return (
							<tr key={item.id} className="border-b last:border-b-0 hover:bg-muted/30">
								<td className="border-r px-2.5 py-1.5 text-center text-muted-foreground">{idx + 1}</td>
								{showGenderColumns ? (
									<>
										<td className="border-r px-2.5 py-1.5 text-center font-medium">{item.shortLabel ?? "--"}</td>
										<td className="border-r px-3 py-1.5">{pangkatLabel}</td>
										<td className="border-r px-2.5 py-1.5 text-right tabular-nums">{item.lakiLaki ?? 0}</td>
										<td className="border-r px-2.5 py-1.5 text-right tabular-nums">{item.perempuan ?? 0}</td>
										<td className="px-2.5 py-1.5 text-right font-semibold tabular-nums">{item.total}</td>
									</>
								) : (
									<>
										<td className="border-r px-3 py-1.5">{item.label}</td>
										<td className="border-r px-2.5 py-1.5 text-right font-medium tabular-nums">{item.total}</td>
										<td className="px-2.5 py-1.5 text-right tabular-nums text-muted-foreground">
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
							<td colSpan={3} className="border-t border-r px-3 py-2 text-right">
								Total Pegawai
							</td>
							<td className="border-t border-r px-2.5 py-2 text-right tabular-nums">{totalLk}</td>
							<td className="border-t border-r px-2.5 py-2 text-right tabular-nums">{totalPr}</td>
							<td className="border-t px-2.5 py-2 text-right tabular-nums">{grandTotal}</td>
						</tr>
					) : (
						<tr>
							<td colSpan={2} className="border-t border-r px-3 py-2 text-right">
								Total Pegawai
							</td>
							<td className="border-t border-r px-2.5 py-2 text-right tabular-nums">{grandTotal}</td>
							<td className="border-t px-2.5 py-2 text-right tabular-nums">100.0%</td>
						</tr>
					)}
				</tfoot>
			</table>
		</div>
	);
}
