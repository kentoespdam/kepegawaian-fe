import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const { mockCookies, mockVerifySession, mockReadSession, mockResolveToken } = vi.hoisted(() => ({
	mockCookies: vi.fn(),
	mockVerifySession: vi.fn(),
	mockReadSession: vi.fn(),
	mockResolveToken: vi.fn(),
}));

vi.mock("react", async () => {
	const actual = await vi.importActual<typeof import("react")>("react");
	return { ...actual, cache: <T extends (...args: never[]) => unknown>(fn: T) => fn };
});

vi.mock("next/headers", () => ({
	cookies: mockCookies,
}));

vi.mock("./verifySession", () => ({
	verifySession: mockVerifySession,
}));

vi.mock("./appwriteSession", () => ({
	readSession: mockReadSession,
	resolveToken: mockResolveToken,
}));

import { getPegawaiSession } from "./pegawaiSession";

const FAKE_USER = {
	$id: "101",
	name: "Budi",
	email: "871000329@pdam.local",
};

describe("getPegawaiSession", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mockVerifySession.mockResolvedValue(FAKE_USER);
		mockCookies.mockResolvedValue({ get: vi.fn(() => ({ value: "sess" })) });
		mockReadSession.mockReturnValue("sess");
		mockResolveToken.mockResolvedValue("jwt-token");
	});

	afterEach(() => {
		vi.unstubAllGlobals();
	});

	it("returns pegawai data with reason OK and httpStatus 200 on 200 OK", async () => {
		const pegawai = { id: 101, nipam: "871000329", biodata: { nik: "33020001", nama: "Budi" } };
		vi.stubGlobal(
			"fetch",
			vi.fn().mockResolvedValue({
				ok: true,
				status: 200,
				json: async () => ({ data: pegawai }),
			}),
		);

		const res = await getPegawaiSession();
		expect(res.pegawai).toEqual(pegawai);
		expect(res.nipam).toBe("871000329");
		expect(res.nik).toBe("33020001");
		expect(res.reason).toBe("OK");
		expect(res.httpStatus).toBe(200);
	});

	it("calls self-service endpoint /pegawai/me (not /pegawai/{id})", async () => {
		const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200, json: async () => ({ data: { id: 16 } }) });
		vi.stubGlobal("fetch", fetchMock);

		await getPegawaiSession();
		expect(fetchMock).toHaveBeenCalledTimes(1);
		expect(String(fetchMock.mock.calls[0][0])).toMatch(/\/pegawai\/me$/);
	});

	it("returns FORBIDDEN on 403 without fallback", async () => {
		const fetchMock = vi.fn().mockResolvedValue({ ok: false, status: 403 });
		vi.stubGlobal("fetch", fetchMock);

		const res = await getPegawaiSession();
		expect(res.pegawai).toBeNull();
		expect(res.reason).toBe("FORBIDDEN");
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it("returns reason NOT_FOUND and httpStatus 404 on 404 Not Found", async () => {
		vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false, status: 404 }));

		const res = await getPegawaiSession();
		expect(res.pegawai).toBeNull();
		expect(res.reason).toBe("NOT_FOUND");
		expect(res.httpStatus).toBe(404);
	});

	it("returns reason NO_JWT and httpStatus null when resolveToken returns null", async () => {
		mockResolveToken.mockResolvedValue(null);
		const fetchMock = vi.fn();
		vi.stubGlobal("fetch", fetchMock);

		const res = await getPegawaiSession();
		expect(res.pegawai).toBeNull();
		expect(res.reason).toBe("NO_JWT");
		expect(res.httpStatus).toBeNull();
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it("returns reason ERROR and httpStatus null when fetch throws", async () => {
		vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("network down")));

		const res = await getPegawaiSession();
		expect(res.pegawai).toBeNull();
		expect(res.reason).toBe("ERROR");
		expect(res.httpStatus).toBeNull();
	});
});
