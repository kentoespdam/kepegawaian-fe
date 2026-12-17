import { notFound } from "next/navigation";
import type { Permission } from "./permissions";

/**
 * Cek permission granular (dari GET /account/me) pada list permissions user.
 * Permission-only (ADR-0050 / BE ADR-0063): tanpa bypass role maupun ADMIN shortcut.
 */
export function hasPermission(perms: string[], p: Permission): boolean {
	return perms.includes(p);
}

export function forbidden(): never {
	notFound();
}
