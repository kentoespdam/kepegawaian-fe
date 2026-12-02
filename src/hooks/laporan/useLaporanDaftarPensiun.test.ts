/** @vitest-environment jsdom */
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import { createElement, type ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useLaporanDaftarPensiun } from "./useLaporanDaftarPensiun";

function createWrapper() {
	const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
	return function Wrapper({ children }: { children: ReactNode }) {
		return createElement(QueryClientProvider, { client: queryClient }, children);
	};
}

afterEach(() => vi.unstubAllGlobals());

describe("useLaporanDaftarPensiun", () => {
	it("requests and unwraps daftar pensiun rows for the selected period", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(
				JSON.stringify({
					data: [{ id: 10, nipam: "771100531", nama: "Pegawai Pensiun" }],
				}),
				{
					status: 200,
					headers: { "Content-Type": "application/json" },
				},
			),
		);
		vi.stubGlobal("fetch", fetchMock);

		const { result } = renderHook(() => useLaporanDaftarPensiun("GTE_2"), { wrapper: createWrapper() });

		await waitFor(() => expect(result.current.data).toEqual([{ id: 10, nipam: "771100531", nama: "Pegawai Pensiun" }]));
		expect(fetchMock).toHaveBeenCalledWith("/api/proxy/laporan/kepegawaian/daftar_pensiun?filter=GTE_2");
	});
});
