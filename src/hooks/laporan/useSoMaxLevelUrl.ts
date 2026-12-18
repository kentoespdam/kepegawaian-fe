"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";

export const SO_MAX_LEVELS = [2, 5, 6, 7] as const;
export type SoMaxLevel = (typeof SO_MAX_LEVELS)[number];

export function parseSoMaxLevel(value: string | null): SoMaxLevel {
	const parsed = Number(value);
	return SO_MAX_LEVELS.find((item) => item === parsed) ?? 6;
}

export function useSoMaxLevelUrl() {
	const router = useRouter();
	const pathname = usePathname();
	const searchParams = useSearchParams();
	const maxLevel = parseSoMaxLevel(searchParams.get("maxLevel"));

	function setMaxLevel(value: SoMaxLevel) {
		const params = new URLSearchParams(searchParams.toString());
		params.set("maxLevel", String(value));
		router.replace(`${pathname}?${params.toString()}`, { scroll: false });
	}

	return { maxLevel, setMaxLevel };
}
