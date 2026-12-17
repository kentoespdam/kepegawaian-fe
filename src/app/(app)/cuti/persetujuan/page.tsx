import { Suspense } from "react";
import { forbidden, getAccountSession, getPegawaiSession, hasPermission, PERMISSION, verifySession } from "@/lib/auth";
import { PersetujuanPageClient } from "./persetujuan-page-client";

export default async function CutiPersetujuanPage() {
	const [, { permissions }, { pegawai }] = await Promise.all([
		verifySession(),
		getAccountSession(),
		getPegawaiSession(),
	]);
	if (!hasPermission(permissions, PERMISSION.CUTI_APPROVE)) forbidden();
	return (
		<Suspense fallback={<div className="p-6 text-muted-foreground">Memuat...</div>}>
			<PersetujuanPageClient pegawaiId={pegawai?.id ?? null} jabatanId={pegawai?.jabatan?.id ?? null} />
		</Suspense>
	);
}
