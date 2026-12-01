/** @vitest-environment jsdom */
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useLaporanKontrak } from "./useLaporanKontrak";

function createWrapper() {
	const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
	return function Wrapper({ children }: { children: ReactNode }) {
		return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
	};
}

afterEach(() => {
	vi.unstubAllGlobals();
});

describe("useLaporanKontrak", () => {
	it("requests the selected contract filter and unwraps the response", async () => {
		const fetchMock = vi.fn().mockResolvedValue(
			new Response(JSON.stringify({ data: [{ nipam: "771100531", nama: "Pegawai Kontrak" }] }), {
				status: 200,
				headers: { "Content-Type": "application/json" },
			}),
		);
		vi.stubGlobal("fetch", fetchMock);

		const { result } = renderHook(() => useLaporanKontrak("GTE_1_MONTH"), { wrapper: createWrapper() });

		await waitFor(() => expect(result.current.data).toEqual([{ nipam: "771100531", nama: "Pegawai Kontrak" }]));
		expect(fetchMock).toHaveBeenCalledWith("/api/proxy/laporan/kepegawaian/kontrak?filter=GTE_1_MONTH");
	});
});
