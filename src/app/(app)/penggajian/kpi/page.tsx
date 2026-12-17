import type { Metadata } from "next";
import { forbidden, getAccountSession, hasPermission, PERMISSION, verifySession } from "@/lib/auth";
import { KpiClient } from "./kpi-client";

export const metadata: Metadata = {
	title: "00. Input Data KPI | Kepegawaian",
};

export default async function KpiPage() {
	const [, { permissions }] = await Promise.all([verifySession(), getAccountSession()]);
	if (!hasPermission(permissions, PERMISSION.PENGGAJIAN_READ)) forbidden();
	return <KpiClient />;
}
