import { adminApi } from "../baseQuery";
import type { SettingChangePasswordPayload,  } from "../types";

export const settingAPI = adminApi.injectEndpoints({
    endpoints: (builder) => ({
        settingChangePassword: builder.mutation<{success: boolean}, SettingChangePasswordPayload>({
            query: (payload) => ({
                url: '/auth/password/change',
                method: 'POST',
                body: payload
            }),
        }),
    }),
})

export const {
    useSettingChangePasswordMutation
} = settingAPI;