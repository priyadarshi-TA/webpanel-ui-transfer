
import { ScreenerFilterResponse, ScreenerPopularResponse, ScreenerResponse } from "@/interface/screenerInterface";
import { adminApi } from "../baseQuery";
import type {  ScreenerPayload,  } from "../types";

export const screenerAPI = adminApi.injectEndpoints({
    endpoints: (builder) => ({
        getScreener: builder.mutation<ScreenerResponse, ScreenerPayload>({
            query: (payload) => ({
                url: '/screener/assets',
                method: 'POST',
                body: payload
            }),
        }),
        getScreenerMetadata: builder.query<ScreenerFilterResponse, void>({
            query: () => {
                return {
                url: "/screener/metadata",
                method: "GET",
                };
            },
        }),
        getScreenerPopular: builder.query<ScreenerPopularResponse, void>({
            query: () => {
                return {
                url: "/screener/popular",
                method: "GET",
                };
            },
        }),
    }),
})

export const {
    useGetScreenerMutation,
    useGetScreenerMetadataQuery,
    useGetScreenerPopularQuery
} = screenerAPI;