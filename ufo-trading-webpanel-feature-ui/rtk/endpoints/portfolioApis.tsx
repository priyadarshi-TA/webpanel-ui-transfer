
import { PortfolioListResponse } from "@/interface/portfolioInterface";
import { adminApi } from "../baseQuery";
import type { CreatePortfolioPayload, PortfolioListPayload,  } from "../types";

export const portfolioAPI = adminApi.injectEndpoints({
    endpoints: (builder) => ({
        getPortfolio: builder.query<PortfolioListResponse, PortfolioListPayload | void>({
            query: (params) => {
                const searchParams = new URLSearchParams();

                if (params?.offset !== undefined) {
                searchParams.append("page", String(params.offset));
                }
                if (params?.limit !== undefined) {
                searchParams.append("limit", String(params.limit));
                }
                const queryString = searchParams.toString();
                return {
                url: `/portfolios/${queryString ? `?${queryString}` : ""}`,
                method: "GET",
                };
            },
            providesTags: [{ type: "getPortfolio" as const }],
            }),
        createPortfolio: builder.mutation<{success: boolean}, CreatePortfolioPayload>({
            query: (payload) => ({
                url: '/portfolios/',
                method: 'POST',
                body: payload
            }),
        }),
        updatePortfolio: builder.mutation<{success: boolean}, CreatePortfolioPayload>({
            query: ({id, ...payload}) => ({
                url: `/portfolios/${id}`,
                method: 'PUT',
                body: payload
            }),
        }),
        AddPortfolioFromScreen: builder.mutation<{success: boolean}, {symbols: string[], id: number}>({
            query: ({id, ...payload}) => ({
                url: `/portfolios/${id}/add-from-screen`,
                method: 'POST',
                body: payload
            }),
            invalidatesTags: [{type: "getPortfolio" as const}]
        }),
    }),
})

export const {
    useGetPortfolioQuery,
    useCreatePortfolioMutation,
    useUpdatePortfolioMutation,
    useAddPortfolioFromScreenMutation
} = portfolioAPI;