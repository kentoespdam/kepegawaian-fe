"use client";

import { max, scaleBand, scaleLinear } from "d3";
import { useState } from "react";
import type { StatistikChartItem } from "./types";

interface StatistikBarChartProps {
	items: StatistikChartItem[];
	title?: string;
}

const CHART_WIDTH = 640;
const ROW_HEIGHT = 28;
const MARGIN = { top: 12, right: 24, bottom: 36, left: 190 };

export function StatistikBarChart({ items, title }: StatistikBarChartProps) {
	const [hoveredId, setHoveredId] = useState<string | null>(null);

	if (items.length === 0) {
		return (
			<div className="flex h-64 items-center justify-center rounded-lg border border-dashed text-sm text-muted-foreground">
				Tidak ada data untuk ditampilkan pada grafik batang.
			</div>
		);
	}

	const isStacked = items.some((item) => item.lakiLaki !== undefined || item.perempuan !== undefined);
	const chartHeight = Math.max(220, items.length * ROW_HEIGHT + MARGIN.top + MARGIN.bottom);
	const innerWidth = CHART_WIDTH - MARGIN.left - MARGIN.right;
	const innerHeight = chartHeight - MARGIN.top - MARGIN.bottom;

	const maxTotal = max(items, (d) => d.total) ?? 0;
	const xScale = scaleLinear()
		.domain([0, maxTotal > 0 ? maxTotal : 10])
		.nice()
		.range([0, innerWidth]);

	const yScale = scaleBand<string>()
		.domain(items.map((d) => d.id))
		.range([0, innerHeight])
		.padding(0.28);

	const ticks = xScale.ticks(6);
	const hoveredItem = items.find((item) => item.id === hoveredId) ?? null;

	return (
		<div className="relative flex flex-col gap-3">
			{title ? <h3 className="text-sm font-semibold text-foreground">{title}</h3> : null}
			<div className="w-full overflow-x-auto">
				<svg
					viewBox={`0 0 ${CHART_WIDTH} ${chartHeight}`}
					className="h-auto w-full min-w-[480px]"
					role="img"
					aria-label={title ?? "Grafik Batang Statistik Pegawai"}
				>
					<g transform={`translate(${MARGIN.left},${MARGIN.top})`}>
						{ticks.map((tick) => {
							const x = xScale(tick);
							return (
								<g key={tick} transform={`translate(${x},0)`}>
									<line y1={0} y2={innerHeight} className="stroke-border/60" strokeDasharray="2,2" />
									<text y={innerHeight + 16} textAnchor="middle" className="fill-muted-foreground text-[10px]">
										{tick}
									</text>
								</g>
							);
						})}

						{items.map((item) => {
							const y = yScale(item.id) ?? 0;
							const bandwidth = yScale.bandwidth();
							const lkWidth = xScale(item.lakiLaki ?? 0);
							const prWidth = xScale(item.perempuan ?? 0);
							const totalWidth = xScale(item.total);
							const truncatedLabel = item.label.length > 28 ? `${item.label.slice(0, 26)}…` : item.label;

							return (
								// biome-ignore lint/a11y/noStaticElementInteractions: chart hover tooltip
								<g
									key={item.id}
									aria-label={item.label}
									transform={`translate(0,${y})`}
									onMouseEnter={() => setHoveredId(item.id)}
									onMouseLeave={() => setHoveredId(null)}
									className="cursor-pointer"
								>
									<text x={-8} y={bandwidth / 2} dy="0.35em" textAnchor="end" className="fill-foreground text-[10px]">
										{truncatedLabel}
									</text>

									{isStacked ? (
										<>
											<rect
												x={0}
												y={0}
												width={Math.max(0, lkWidth)}
												height={bandwidth}
												rx={2}
												fill="#0f766e"
												className="transition-opacity hover:opacity-85"
											/>
											<rect
												x={lkWidth}
												y={0}
												width={Math.max(0, prWidth)}
												height={bandwidth}
												rx={2}
												fill="#ef4444"
												className="transition-opacity hover:opacity-85"
											/>
										</>
									) : (
										<rect
											x={0}
											y={0}
											width={Math.max(0, totalWidth)}
											height={bandwidth}
											rx={2}
											fill="#0f766e"
											className="transition-opacity hover:opacity-85"
										/>
									)}

									<text
										x={totalWidth + 6}
										y={bandwidth / 2}
										dy="0.35em"
										className="fill-muted-foreground text-[10px] font-medium tabular-nums"
									>
										{item.total}
									</text>
								</g>
							);
						})}

						<text
							x={innerWidth / 2}
							y={innerHeight + 32}
							textAnchor="middle"
							className="fill-muted-foreground text-[11px] font-medium"
						>
							Total Pegawai
						</text>

						{hoveredItem ? (
							<g
								transform={`translate(${Math.min(Math.max(xScale(hoveredItem.total) + 10, 8), innerWidth - 190)}, ${Math.max((yScale(hoveredItem.id) ?? 0) - 8, 4)})`}
								className="pointer-events-none"
							>
								<rect
									width={185}
									height={isStacked ? 54 : 40}
									rx={6}
									className="fill-popover stroke-border"
									strokeWidth={1}
								/>
								<text x={10} y={16} className="fill-popover-foreground text-[10px] font-semibold">
									{hoveredItem.label.length > 24 ? `${hoveredItem.label.slice(0, 22)}…` : hoveredItem.label}
								</text>
								{isStacked ? (
									<>
										<text x={10} y={31} className="fill-muted-foreground text-[9.5px]">
											LK: {hoveredItem.lakiLaki ?? 0} · PR: {hoveredItem.perempuan ?? 0}
										</text>
										<text x={10} y={44} className="fill-foreground text-[9.5px] font-medium">
											Total: {hoveredItem.total} ({hoveredItem.persen.toFixed(1)}%)
										</text>
									</>
								) : (
									<text x={10} y={31} className="fill-muted-foreground text-[9.5px]">
										Total: {hoveredItem.total} pegawai ({hoveredItem.persen.toFixed(1)}%)
									</text>
								)}
							</g>
						) : null}
					</g>
				</svg>
			</div>

			{isStacked ? (
				<div className="flex items-center justify-center gap-5 text-xs text-muted-foreground">
					<span className="flex items-center gap-1.5">
						<span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#0f766e]" />
						Laki-laki
					</span>
					<span className="flex items-center gap-1.5">
						<span className="inline-block h-2.5 w-2.5 rounded-xs bg-[#ef4444]" />
						Perempuan
					</span>
				</div>
			) : null}
		</div>
	);
}
