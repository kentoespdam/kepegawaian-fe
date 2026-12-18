import { AlertCircle, FileDown, FileSpreadsheet, Loader2 } from "lucide-react";
import type { ReactNode } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface LaporanPageHeaderProps {
	title: string;
	description?: ReactNode;
	actions?: ReactNode;
	className?: string;
}

export function LaporanPageHeader({ title, description, actions, className }: LaporanPageHeaderProps) {
	return (
		<header className={cn("flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between", className)}>
			<div className="min-w-0 space-y-1">
				<h1 className="text-2xl font-semibold text-foreground">{title}</h1>
				{description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
			</div>
			{actions ? (
				<div className="flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center lg:w-auto">
					{actions}
				</div>
			) : null}
		</header>
	);
}

export interface LaporanFilterOption {
	value: string;
	label: string;
}

export interface LaporanFilterFieldProps {
	id: string;
	label: string;
	value: string | number;
	onChange: (value: string) => void;
	options?: readonly LaporanFilterOption[];
	type?: "text" | "number" | "date";
	placeholder?: string;
	min?: number;
	max?: number;
	className?: string;
	controlClassName?: string;
}

const CONTROL_CLASS =
	"h-11 w-full rounded-md border border-input bg-card px-3 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:w-auto sm:min-w-44";

export function LaporanFilterField({
	id,
	label,
	value,
	onChange,
	options,
	type = "text",
	placeholder,
	min,
	max,
	className,
	controlClassName,
}: LaporanFilterFieldProps) {
	const controlClasses = cn(CONTROL_CLASS, controlClassName);

	return (
		<div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
			<label htmlFor={id} className="text-sm font-medium text-foreground">
				{label}
			</label>
			{options ? (
				<select id={id} value={value} onChange={(event) => onChange(event.target.value)} className={controlClasses}>
					{options.map((option) => (
						<option key={option.value} value={option.value}>
							{option.label}
						</option>
					))}
				</select>
			) : (
				<input
					id={id}
					type={type}
					value={value}
					placeholder={placeholder}
					min={min}
					max={max}
					onChange={(event) => onChange(event.target.value)}
					className={controlClasses}
				/>
			)}
		</div>
	);
}

export interface LaporanTableLoadingProps {
	variant: "loading";
	message?: string;
	rows?: number;
	className?: string;
}

export interface LaporanTableErrorProps {
	variant: "error";
	message?: string;
	retryLabel?: string;
	onRetry?: () => void;
	className?: string;
}

export interface LaporanTableEmptyProps {
	variant: "empty";
	message: string;
	className?: string;
}

export type LaporanTableStateProps = LaporanTableLoadingProps | LaporanTableErrorProps | LaporanTableEmptyProps;

export function LaporanTableState(props: LaporanTableStateProps) {
	if (props.variant === "loading") {
		const rows = props.rows ?? 4;
		const skeletonRows = Array.from({ length: rows }, (_, index) => `skeleton-${index}`);
		return (
			<output
				aria-live="polite"
				aria-busy="true"
				className={cn("block rounded-lg border border-border bg-card p-6", props.className)}
			>
				<p className="mb-4 text-sm text-muted-foreground">{props.message ?? "Memuat data..."}</p>
				<div className="space-y-3" aria-hidden="true">
					{skeletonRows.map((rowKey) => (
						<div key={rowKey} className="h-10 animate-pulse rounded-md bg-muted" />
					))}
				</div>
			</output>
		);
	}

	if (props.variant === "error") {
		return (
			<div
				role="alert"
				className={cn(
					"flex flex-col items-center justify-center gap-3 rounded-lg border border-destructive/40 bg-destructive/5 p-6 text-center",
					props.className,
				)}
			>
				<AlertCircle aria-hidden="true" className="size-5 text-destructive" />
				<p className="text-sm text-destructive">{props.message ?? "Gagal memuat data."}</p>
				{props.onRetry ? (
					<Button type="button" variant="outline" className="h-11" onClick={props.onRetry}>
						{props.retryLabel ?? "Coba lagi"}
					</Button>
				) : null}
			</div>
		);
	}

	return (
		<div
			className={cn(
				"flex flex-col items-center justify-center gap-2 rounded-lg border border-border bg-card p-6 text-center text-sm text-muted-foreground",
				props.className,
			)}
		>
			{props.message}
		</div>
	);
}

export interface LaporanExportLinkProps {
	href: string;
	label?: string;
	icon?: "file-down" | "file-spreadsheet";
	className?: string;
	onClick?: never;
	loading?: never;
	loadingLabel?: never;
	disabled?: never;
}

export interface LaporanExportActionProps {
	href?: never;
	onClick: () => void;
	label?: string;
	loading?: boolean;
	loadingLabel?: string;
	disabled?: boolean;
	icon?: "file-down" | "file-spreadsheet";
	className?: string;
}

export type LaporanExportButtonProps = LaporanExportLinkProps | LaporanExportActionProps;

export function LaporanExportButton(props: LaporanExportButtonProps) {
	const label = props.label ?? "Simpan ke Excel";
	const icon =
		props.icon === "file-spreadsheet" ? (
			<FileSpreadsheet aria-hidden="true" className="size-4" />
		) : (
			<FileDown aria-hidden="true" className="size-4" />
		);
	const classes = cn("h-11 w-full justify-center gap-2 sm:w-auto", props.className);

	if (props.href !== undefined) {
		return (
			<a href={props.href} className={buttonVariants({ variant: "default", className: classes })}>
				{icon}
				<span>{label}</span>
			</a>
		);
	}

	const isLoading = props.loading ?? false;

	return (
		<Button
			type="button"
			variant="default"
			className={classes}
			onClick={props.onClick}
			disabled={props.disabled || isLoading}
		>
			{isLoading ? <Loader2 aria-hidden="true" className="size-4 animate-spin" /> : icon}
			<span>{isLoading ? (props.loadingLabel ?? "Menyiapkan Ekspor...") : label}</span>
		</Button>
	);
}
