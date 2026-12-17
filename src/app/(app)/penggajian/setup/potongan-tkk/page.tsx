import { forbidden, getAccountSession, hasPermission, PERMISSION, verifySession } from "@/lib/auth";
import { PotonganTkkClient } from "./potongan-tkk-client";

export default async function PotonganTkkPage() {
	const [, { permissions }] = await Promise.all([verifySession(), getAccountSession()]);
	if (!hasPermission(permissions, PERMISSION.PENGGAJIAN_READ)) forbidden();

	return <PotonganTkkClient />;
}
