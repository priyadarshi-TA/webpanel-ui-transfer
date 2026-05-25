import { StrategyDetailResponse } from "@/interface/strategyInterface";
import { adminApi } from "../baseQuery";
import { GetIndicatorsResponse, GetStrategyResponse, StrategyListPayload, StrategyPayload } from "../types";

export const strategyAPI = adminApi.injectEndpoints({
    endpoints: (builder) => ({
        getStrategy: builder.query<GetStrategyResponse, StrategyListPayload | void>({
            query: (payload) => {
                return {
                url: '/user-strategies',
                method: "GET",
                ...(payload ? { params: payload } : {}),
                };
            },
            providesTags: [{ type: "getStrategy" as const }],
        }),
        getStrategyDetail: builder.query<StrategyDetailResponse, string>({
            query: (id) => {
                return {
                url: `/user-strategies/${id}`,
                method: "GET",
                };
            },
        }),
        getIndicators: builder.query<GetIndicatorsResponse, void>({
            query: () => {
                return {
                url: '/builder/schema',
                method: "GET",
                };
            },
        }),
        createStrategy: builder.mutation<{success: boolean}, StrategyPayload>({
            query: (payload) => ({
                url: '/builder/strategies',
                method: 'POST',
                body: payload
            }),
            invalidatesTags: [{type: "getStrategy" as const}]
        }),
        updateStrategy: builder.mutation<{success: boolean}, StrategyPayload>({
            query: ({id, ...payload}) => ({
                url: `/user-strategies/${id}`,
                method: 'PUT',
                body: payload
            }),
            invalidatesTags: [{type: "getStrategy" as const}]
        }),
    }),
})

export const {
    useGetStrategyQuery,
    useGetStrategyDetailQuery,
    useGetIndicatorsQuery,
    useCreateStrategyMutation,
    useUpdateStrategyMutation
} = strategyAPI;