/** @vitest-environment jsdom */
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useLaporanLta } from "./useLaporanLta";

function createWrapper() {
	const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
	return function Wrapper({ children }: { children: ReactNode }) {
		return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
	};
}

afterEach(() => vi.unstubAllGlobals());

describe("useLaporanLta", () => {
	it("requests and unwraps the selected period", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify({ data: [{ id: 7, namaAnak: "Anak Contoh" }] }), {
				status: 200,
				headers: { "Content-Type": "application/json" },
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const { result } = renderHook(() => useLaporanLta("GTE_2"), { wrapper: createWrapper() });
		await waitFor(() => expect(result.current.data).toEqual([{ id: 7, namaAnak: "Anak Contoh" }]));
		expect(fetchMock).toHaveBeenCalledWith("/api/proxy/laporan/kepegawaian/lepas_tanggungan_anak?filter=GTE_2");
	});
});
