import { forbidden, getAccountSession, hasPermission, PERMISSION, verifySession } from "@/lib/auth";
import { PendapatanNonPajakClient } from "./pendapatan-non-pajak-client";

export default async function PendapatanNonPajakPage() {
	const [, { permissions }] = await Promise.all([verifySession(), getAccountSession()]);
	if (!hasPermission(permissions, PERMISSION.PENGGAJIAN_READ)) forbidden();

	return <PendapatanNonPajakClient />;
}
