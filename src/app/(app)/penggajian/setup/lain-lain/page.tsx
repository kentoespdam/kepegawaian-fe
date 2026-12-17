import { forbidden, getAccountSession, hasPermission, PERMISSION, verifySession } from "@/lib/auth";
import { ParameterSettingClient } from "./parameter-setting-client";

export default async function ParameterSettingPage() {
	const [, { permissions }] = await Promise.all([verifySession(), getAccountSession()]);
	if (!hasPermission(permissions, PERMISSION.PENGGAJIAN_READ)) forbidden();

	return <ParameterSettingClient />;
}
