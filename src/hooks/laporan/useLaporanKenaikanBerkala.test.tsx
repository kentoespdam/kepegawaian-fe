/** @vitest-environment jsdom */
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useLaporanKenaikanBerkala } from "./useLaporanKenaikanBerkala";

function createWrapper() {
	const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
	return function Wrapper({ children }: { children: ReactNode }) {
		return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
	};
}

afterEach(() => vi.unstubAllGlobals());

describe("useLaporanKenaikanBerkala", () => {
	it("requests and unwraps kenaikan berkala rows with filter and jenisSk", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: [{ id: 12, nipam: "771100531", nama: "Pegawai Contoh" }],
				}),
				{
					status: 200,
					headers: { "Content-Type": "application/json" },
				},
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const { result } = renderHook(
			() => useLaporanKenaikanBerkala({ filter: "GTE_2", jenisSk: "SK_KENAIKAN_PANGKAT_GOLONGAN" }),
			{ wrapper: createWrapper() },
		);

		await waitFor(() => expect(result.current.data).toEqual([{ id: 12, nipam: "771100531", nama: "Pegawai Contoh" }]));
		expect(fetchMock).toHaveBeenCalledWith(
			"/api/proxy/laporan/kepegawaian/kenaikan_berkala?filter=GTE_2&jenisSk=SK_KENAIKAN_PANGKAT_GOLONGAN",
		);
	});
});
