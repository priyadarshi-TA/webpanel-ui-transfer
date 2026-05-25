import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "./store";
import type {  AuthStateData } from "./types";
import { Mutex } from 'async-mutex';
import { clearAuth, updateNewToken } from "./slices/authSlice";

interface RefreshTokenResponse {
  accessToken: string;
  refreshToken: string;
}
const mutex = new Mutex();

const baseQueryWithReAuth = fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_BASE_URL,
    prepareHeaders: (headers: Headers, { getState  }) => {
    // prepareHeaders: (headers: Headers, { getState, extraOptions  }) => {
        // const skipAuth = (extraOptions as {skipAuth?: boolean}).skipAuth;
        // if (skipAuth) return headers;
        const state = getState() as RootState;
        const token = state.auth.data?.accessToken;
        
        if (token) {
            headers.set('Authorization', `Bearer ${token}`);
        }
        const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
        headers.set("Timezone", timezone);
        return headers
    },
})

const baseQueryWithRefresh: typeof baseQueryWithReAuth = async (args, api, extraOptions) => {
    const release = await mutex.acquire();

    try {
      let result = await baseQueryWithReAuth(args, api, extraOptions);

      if (result.error && result.error.status === 498) {
        // Get deviceToken from Redux state
        const state = api.getState() as RootState;
        const refreshToken = state.auth.data?.refreshToken;

        // Token expired, try to refresh
        const refreshResult = await baseQueryWithReAuth(
            {
            url: '/auth/refresh-token',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                refreshToken: refreshToken || '',
            })
            },
            api,
            extraOptions
        ) as { data: RefreshTokenResponse | undefined };

        if (refreshResult.data) {
          const prevAuth = (api.getState() as RootState).auth.data as AuthStateData;

          const updatedAuthData: AuthStateData = {
            ...prevAuth,
            accessToken: refreshResult?.data?.accessToken,
            refreshToken: refreshResult?.data?.refreshToken,
          };

          // Update Redux state with new auth data
          api.dispatch(updateNewToken(updatedAuthData));

          // Retry the original request with new token
          result = await baseQueryWithReAuth(args, api, extraOptions);
        } else {
          // Refresh failed, logout user
          api.dispatch(clearAuth());
          window.location.href = '/'; 
        }
      } else if (result.error && result.error.status === 401) {
        api.dispatch(clearAuth());
        window.location.href = '/';
      }
    return result;
    } finally {
        release();
    }
}

export const adminApi = createApi({
    reducerPath: 'adminApi',
    baseQuery: baseQueryWithRefresh,
    tagTypes: ["getPortfolio", "getStrategy"],
    endpoints: () => ({}),
});