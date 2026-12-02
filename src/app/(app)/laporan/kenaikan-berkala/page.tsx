import type { Metadata } from "next";
import { Suspense } from "react";
import { getAccountSession, hasPermission, PERMISSION, verifySession } from "@/lib/auth";
import { forbidden } from "@/lib/auth/can";
import { KenaikanBerkalaPageClient } from "./page-client";

export const metadata: Metadata = {
	title: "Daftar Kenaikan Gaji/Pangkat Berkala | Perumdam Tirta Satria",
	description: "Daftar pegawai yang akan mendapatkan kenaikan gaji berkala atau kenaikan pangkat.",
};

export default async function KenaikanBerkalaReportPage() {
	const [, { permissions, roles }] = await Promise.all([verifySession(), getAccountSession()]);
	if (!hasPermission(permissions, PERMISSION.LAPORAN_READ, roles)) forbidden();

	return (
		<Suspense fallback={<div className="p-6 text-muted-foreground">Memuat...</div>}>
			<KenaikanBerkalaPageClient />
		</Suspense>
	);
}
