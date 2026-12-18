import { cookies } from "next/headers";
import { cache } from "react";
import type { AppwriteUser } from "@/types/auth";
import type { PegawaiResponseDetail } from "@/types/pegawai/pegawai";
import { readSession, resolveToken } from "./appwriteSession";
import { verifySession } from "./verifySession";

const BACKEND_URL = process.env.BACKEND_URL ?? "";

export type PegawaiSessionReason = "OK" | "NOT_FOUND" | "FORBIDDEN" | "UNAUTHORIZED" | "NO_JWT" | "ERROR";

export interface PegawaiSession {
	user: AppwriteUser;
	pegawai: PegawaiResponseDetail | null;
	nipam: string | null;
	nik: string | null;
	reason: PegawaiSessionReason;
	httpStatus: number | null;
}

function mapHttpReason(status: number): PegawaiSessionReason {
	if (status === 404) return "NOT_FOUND";
	if (status === 403) return "FORBIDDEN";
	if (status === 401) return "UNAUTHORIZED";
	return "ERROR";
}

export const getPegawaiSession = cache(async (): Promise<PegawaiSession> => {
	const user = await verifySession();
	try {
		const cookieStore = await cookies();
		const session = readSession((name) => cookieStore.get(name)?.value);
		// ponytail: cold path mint can't persist cookie in server component —
		// next client-side fetch (/api/proxy/* via useQuery) refreshes the cookie
		// almost immediately after render; mintCache TTL 5s dedups bursts.
		const jwt = await resolveToken((name) => cookieStore.get(name)?.value, session);
		if (!jwt) {
			return { user, pegawai: null, nipam: null, nik: null, reason: "NO_JWT", httpStatus: null };
		}

		// Self-service (BE ADR-0063): identitas dari principal; 404 = akun tidak terhubung ke pegawai.
		const res = await fetch(`${BACKEND_URL}/pegawai/me`, {
			headers: { Authorization: `Bearer ${jwt}` },
		});
		if (!res.ok) {
			return { user, pegawai: null, nipam: null, nik: null, reason: mapHttpReason(res.status), httpStatus: res.status };
		}
		const body = (await res.json()) as { data: PegawaiResponseDetail };
		const pegawai = body.data;
		return {
			user,
			pegawai,
			nipam: pegawai?.nipam ?? null,
			nik: pegawai?.biodata?.nik ?? null,
			reason: "OK",
			httpStatus: res.status,
		};
	} catch {
		return { user, pegawai: null, nipam: null, nik: null, reason: "ERROR", httpStatus: null };
	}
});
