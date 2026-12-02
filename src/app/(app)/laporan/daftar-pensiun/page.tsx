import type { Metadata } from "next";
import { Suspense } from "react";
import { getAccountSession, hasPermission, PERMISSION, verifySession } from "@/lib/auth";
import { forbidden } from "@/lib/auth/can";
import { DaftarPensiunPageClient } from "./page-client";

export const metadata: Metadata = {
	title: "Daftar Pegawai Pensiun | Perumdam Tirta Satria",
	description: "Pantau daftar pegawai yang akan memasuki masa pensiun berdasarkan periode.",
};

export default async function DaftarPensiunReportPage() {
	const [, { permissions, roles }] = await Promise.all([verifySession(), getAccountSession()]);
	if (!hasPermission(permissions, PERMISSION.LAPORAN_READ, roles)) forbidden();

	return (
		<Suspense fallback={<div className="p-6 text-muted-foreground">Memuat...</div>}>
			<DaftarPensiunPageClient />
		</Suspense>
	);
}
