"use client";

import { ChevronDown, FilterX, Plus, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useDebouncedCallback } from "use-debounce";
import { FKComboboxFilter } from "@/components/fk-combobox-filter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useFkOptions } from "@/hooks/useFkOptions";
import { useStatusKerjaOptions, useStatusPegawaiOptions } from "@/hooks/usePegawaiMasterOptions";

// ── Filter definitions ──

interface FilterDef {
	key: string;
	label: string;
	type: "fk" | "select";
	entity?: string;
	labelFn?: (i: Record<string, unknown>) => string;
	options?: { value: string; label: string }[];
}

const EXTRA_FILTERS: FilterDef[] = [
	{ key: "organisasiId", label: "Organisasi", type: "fk", entity: "organisasi" },
	{ key: "jabatanId", label: "Jabatan", type: "fk", entity: "jabatan" },
	{ key: "profesiId", label: "Profesi", type: "fk", entity: "profesi" },
	{ key: "golonganId", label: "Golongan", type: "fk", entity: "golongan" },
	{ key: "gradeId", label: "Grade", type: "fk", entity: "grade", labelFn: (i) => `Grade ${String(i.grade ?? "")}` },
	{ key: "statusKerja", label: "Status Kerja", type: "select" },
	{
		key: "jenisKelamin",
		label: "Jenis Kelamin",
		type: "select",
		options: [
			{ value: "LAKI_LAKI", label: "Laki-laki" },
			{ value: "PEREMPUAN", label: "Perempuan" },
		],
	},
];

// ── Chip label helpers ──

/** Build { value → label } lookup from options array. */
function labelMap(opts: { value: string; label: string }[]): Record<string, string> {
	const m: Record<string, string> = {};
	for (const o of opts) m[o.value] = o.label;
	return m;
}

// ── Sub-components ──

function Chip({ label, onRemove }: { label: string; onRemove: () => void }) {
	return (
		<span className="inline-flex items-center gap-1 rounded-md border bg-secondary/50 px-2.5 py-1 text-xs font-medium">
			{label}
			<button
				type="button"
				onClick={onRemove}
				className="ml-0.5 rounded-sm p-0.5 hover:bg-secondary/80 transition-colors"
				aria-label={`Hapus filter ${label}`}
			>
				<X className="size-3" />
			</button>
		</span>
	);
}

function FilterPanel({
	values,
	onFilterChange,
}: {
	values: Record<string, string>;
	onFilterChange: (key: string, val: string | undefined) => void;
}) {
	const fkOpts: Record<string, { value: string; label: string }[]> = {
		organisasiId: useFkOptions("organisasi"),
		jabatanId: useFkOptions("jabatan"),
		profesiId: useFkOptions("profesi"),
		golonganId: useFkOptions("golongan", (i) => `${String(i.golongan ?? "")} - ${String(i.pangkat ?? "")}`),
		gradeId: useFkOptions("grade", (i) => `Grade ${String(i.grade ?? "")}`),
	};
	const statusKerjaOpts = useStatusKerjaOptions();

	return (
		<>
			{EXTRA_FILTERS.map((f) => {
				const selectOptions = f.key === "statusKerja" ? statusKerjaOpts : (f.options ?? []);
				return (
					<div key={f.key} className="min-w-0 space-y-1.5">
						<Label className="text-sm font-medium">{f.label}</Label>
						{f.type === "fk" ? (
							<FKComboboxFilter
								label={f.label}
								options={fkOpts[f.key] ?? []}
								value={values[f.key]}
								onChange={(val) => onFilterChange(f.key, val ?? undefined)}
							/>
						) : (
							<Select
								value={values[f.key] ?? ""}
								onValueChange={(val) => onFilterChange(f.key, val === "__all__" ? undefined : (val ?? undefined))}
							>
								<SelectTrigger className="h-11 w-full" aria-label={f.label}>
									<SelectValue placeholder={`Pilih ${f.label.toLowerCase()}`} />
								</SelectTrigger>
								<SelectContent>
									<SelectItem value="__all__">Semua {f.label}</SelectItem>
									{selectOptions.map((o) => (
										<SelectItem key={o.value} value={o.value}>
											{o.label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						)}
					</div>
				);
			})}
		</>
	);
}

// ── Main toolbar ──

interface DataPegawaiToolbarProps {
	values: Record<string, string>;
	onFilterChange: (key: string, val: string | undefined) => void;
	onReset: () => void;
	hasActive: boolean;
	onAddClick?: () => void;
}

export function DataPegawaiToolbar({
	values,
	onFilterChange,
	onReset,
	hasActive,
	onAddClick,
}: DataPegawaiToolbarProps) {
	// Pre-fetch FK options for chip labels — call hooks at top level
	const organisasiOpts = useFkOptions("organisasi");
	const jabatanOpts = useFkOptions("jabatan");
	const profesiOpts = useFkOptions("profesi");
	const golonganOpts = useFkOptions("golongan", (i) => `${String(i.golongan ?? "")} - ${String(i.pangkat ?? "")}`);
	const gradeOpts = useFkOptions("grade", (i) => `Grade ${String(i.grade ?? "")}`);
	const statusPegawaiOpts = useStatusPegawaiOptions();
	const statusKerjaOpts = useStatusKerjaOptions();

	const chipMaps: Record<string, Record<string, string>> = {
		organisasiId: labelMap(organisasiOpts),
		jabatanId: labelMap(jabatanOpts),
		profesiId: labelMap(profesiOpts),
		golonganId: labelMap(golonganOpts),
		gradeId: labelMap(gradeOpts),
		statusPegawai: labelMap(statusPegawaiOpts),
		statusKerja: labelMap(statusKerjaOpts),
	};

	const [searchLocal, setSearchLocal] = useState(values.search ?? "");
	const debouncedSearch = useDebouncedCallback((v: string) => onFilterChange("search", v || undefined), 400);
	const [filterOpen, setFilterOpen] = useState(false);

	// Sync search input when URL changes (e.g. on reset)
	useEffect(() => {
		setSearchLocal(values.search ?? "");
	}, [values.search]);

	const activeFilterCount = Object.entries(values).filter(([, v]) => v).length;

	const activeChips = Object.entries(values)
		.filter(([k, v]) => v && k !== "search")
		.map(([k, v]) => {
			if (chipMaps[k]) {
				const name = chipMaps[k][v];
				if (name) return { key: k, label: k === "statusPegawai" ? `Status: ${name}` : name };
			}
			switch (k) {
				case "jenisKelamin":
					return { key: k, label: v === "LAKI_LAKI" ? "Laki-laki" : "Perempuan" };
				default:
					return { key: k, label: v };
			}
		});

	return (
		<div className="mb-4 space-y-2">
			<div className="rounded-lg border bg-card shadow-sm">
				<div className="flex flex-col gap-3 p-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
					<div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
						<div className="relative min-w-0 w-full sm:min-w-60 sm:flex-1">
							<Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
							<Input
								aria-label="Cari nama, NIPAM, NIK"
								placeholder="Cari nama, NIPAM, NIK..."
								value={searchLocal}
								onChange={(e) => {
									const val = e.target.value;
									setSearchLocal(val);
									debouncedSearch(val);
								}}
								className="h-11 pl-9 pr-4 w-full"
							/>
						</div>
						<Select
							value={values.statusPegawai ?? ""}
							onValueChange={(val) =>
								onFilterChange("statusPegawai", val === "__all__" ? undefined : (val ?? undefined))
							}
						>
							<SelectTrigger className="h-11 w-full sm:w-44" aria-label="Status Pegawai">
								<SelectValue placeholder="Semua Status" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="__all__">Semua Status</SelectItem>
								{statusPegawaiOpts.map((o) => (
									<SelectItem key={o.value} value={o.value}>
										{o.label}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
						<Button
							type="button"
							variant="outline"
							aria-expanded={filterOpen}
							aria-controls="data-pegawai-filter-panel"
							aria-label={hasActive ? `Filter (${activeFilterCount})` : "Filter"}
							className="h-11 w-full gap-2 bg-background px-4 sm:w-auto"
							onClick={() => setFilterOpen((v) => !v)}
						>
							<FilterX className="size-4" />
							Filter
							{hasActive && (
								<span className="ml-0.5 flex size-5 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
									{activeFilterCount}
								</span>
							)}
							<ChevronDown className={`size-4 opacity-60 transition-transform ${filterOpen ? "rotate-180" : ""}`} />
						</Button>
					</div>
					<div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center max-sm:*:w-full">
						{hasActive && (
							<Button variant="outline" className="h-11 px-4" onClick={onReset}>
								<FilterX className="mr-1.5 size-3.5" />
								Reset
							</Button>
						)}
						{onAddClick && (
							<Button className="h-11 px-4 font-semibold" onClick={onAddClick}>
								<Plus />
								Tambah
							</Button>
						)}
					</div>
				</div>
				{filterOpen && (
					<div id="data-pegawai-filter-panel" className="border-t px-4 py-4">
						<div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
							<FilterPanel values={values} onFilterChange={onFilterChange} />
						</div>
					</div>
				)}
			</div>
			{activeChips.length > 0 && (
				<div className="flex flex-wrap items-center gap-1.5 px-1">
					{activeChips.map((chip) => (
						<Chip key={chip.key} label={chip.label} onRemove={() => onFilterChange(chip.key, undefined)} />
					))}
				</div>
			)}
		</div>
	);
}
