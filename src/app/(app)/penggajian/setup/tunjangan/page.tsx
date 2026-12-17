import { forbidden, getAccountSession, hasPermission, PERMISSION, verifySession } from "@/lib/auth";
import { TunjanganClient } from "./tunjangan-client";

export default async function TunjanganPage() {
	const [, { permissions }] = await Promise.all([verifySession(), getAccountSession()]);
	if (!hasPermission(permissions, PERMISSION.PENGGAJIAN_READ)) forbidden();

	return <TunjanganClient />;
}
