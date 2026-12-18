"use client";

import { arc, pie } from "d3";
import { useState } from "react";
import { LaporanTableState } from "@/components/laporan/laporan-ui";
import { CHART_COLORS, formatPersen, type StatistikChartItem } from "./types";

interface StatistikPieChartProps {
	items: StatistikChartItem[];
	title?: string;
}

const SIZE = 260;
const RADIUS = SIZE / 2 - 12;

export function StatistikPieChart({ items, title }: StatistikPieChartProps) {
	const [hoveredId, setHoveredId] = useState<string | null>(null);
	const nonZeroItems = items.filter((item) => item.total > 0);

	if (nonZeroItems.length === 0) {
		return (
			<LaporanTableState
				variant="empty"
				message="Tidak ada data untuk grafik komposisi."
				className="border-dashed bg-transparent"
			/>
		);
	}

	const pieGenerator = pie<StatistikChartItem>()
		.value((d) => d.total)
		.sort(null);

	const arcGenerator = arc<ReturnType<typeof pieGenerator>[number]>().innerRadius(0).outerRadius(RADIUS);

	const arcs = pieGenerator(nonZeroItems);
	const hoveredItem = nonZeroItems.find((item) => item.id === hoveredId) ?? null;

	return (
		<div className="flex min-w-0 flex-col items-center gap-4">
			{title ? <h3 className="text-sm font-semibold text-foreground">{title}</h3> : null}
			<div className="flex min-w-0 w-full flex-col items-center gap-6 md:flex-row md:items-start">
				<svg
					width={SIZE}
					height={SIZE}
					viewBox={`0 0 ${SIZE} ${SIZE}`}
					className="h-auto max-w-full shrink-0"
					role="img"
					aria-label={
						title
							? `${title}. ${nonZeroItems.map((item) => `${item.label}: ${item.total} pegawai`).join("; ")}`
							: `Grafik Pie Komposisi Pegawai. ${nonZeroItems.map((item) => `${item.label}: ${item.total} pegawai`).join("; ")}`
					}
				>
					<g transform={`translate(${SIZE / 2},${SIZE / 2})`}>
						{arcs.map((slice, idx) => {
							const color = CHART_COLORS[idx % CHART_COLORS.length];
							const pathData = arcGenerator(slice) ?? "";
							const isHovered = hoveredId === slice.data.id;
							return (
								// biome-ignore lint/a11y/noStaticElementInteractions: chart hover tooltip is supplementary to the visible legend
								<path
									key={slice.data.id}
									aria-label={slice.data.label}
									d={pathData}
									fill={color}
									stroke="var(--background)"
									strokeWidth={isHovered ? 2.5 : 1.5}
									opacity={hoveredId && !isHovered ? 0.55 : 1}
									className="cursor-pointer transition-opacity"
									onMouseEnter={() => setHoveredId(slice.data.id)}
									onMouseLeave={() => setHoveredId(null)}
								/>
							);
						})}

						{hoveredItem ? (
							<g className="pointer-events-none">
								<rect
									x={-96}
									y={-32}
									width={192}
									height={64}
									rx={8}
									className="fill-popover stroke-border"
									strokeWidth={1}
								/>
								<text x={0} y={-10} textAnchor="middle" className="fill-popover-foreground text-xs font-semibold">
									{hoveredItem.label.length > 24 ? `${hoveredItem.label.slice(0, 22)}…` : hoveredItem.label}
								</text>
								<text x={0} y={8} textAnchor="middle" className="fill-foreground text-xs font-semibold tabular-nums">
									{hoveredItem.total} pegawai ({formatPersen(hoveredItem.persen)})
								</text>
								{hoveredItem.lakiLaki !== undefined ? (
									<text x={0} y={24} textAnchor="middle" className="fill-muted-foreground text-xs tabular-nums">
										LK: {hoveredItem.lakiLaki} · PR: {hoveredItem.perempuan ?? 0}
									</text>
								) : null}
							</g>
						) : null}
					</g>
				</svg>

				<ul className="grid min-w-0 w-full max-w-md grid-cols-1 gap-1.5 text-sm sm:grid-cols-2">
					{nonZeroItems.map((item, idx) => {
						const color = CHART_COLORS[idx % CHART_COLORS.length];
						return (
							<li
								key={item.id}
								onMouseEnter={() => setHoveredId(item.id)}
								onMouseLeave={() => setHoveredId(null)}
								className="flex min-w-0 items-center gap-2 rounded px-1.5 py-0.5 hover:bg-muted/60"
							>
								<svg width={10} height={10} className="shrink-0" aria-hidden="true">
									<rect width={10} height={10} rx={2} fill={color} />
								</svg>
								<span className="min-w-0 flex-1 truncate text-foreground" title={item.label}>
									{item.label}
								</span>
								<span className="ml-auto shrink-0 text-xs font-medium text-muted-foreground tabular-nums">
									{formatPersen(item.persen)}
								</span>
							</li>
						);
					})}
				</ul>
			</div>
		</div>
	);
}
