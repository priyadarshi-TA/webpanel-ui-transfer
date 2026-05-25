// rtk/rootReducer.ts
import { combineReducers } from "@reduxjs/toolkit";
import { persistReducer } from "redux-persist";
import storage from "redux-persist/lib/storage";
import { encryptTransform } from "redux-persist-transform-encrypt";

import authReducer from "./slices/authSlice";
import { adminApi } from "./baseQuery";

// Persist ONLY auth
const authPersistConfig = {
  key: "auth",
  storage,
  whitelist: ["data"], // fields inside auth state
  transforms: [
    encryptTransform({
      secretKey:
        typeof window !== "undefined"
          ? process.env.NEXT_PUBLIC_AES_SECRET_KEY || "LOCAL_DEV_SECRET"
          : "SSR_SECRET",
      onError(error) {
        console.error("Persist Encryption Error:", error);
      },
    }),
  ],
};

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  [adminApi.reducerPath]: adminApi.reducer, // NEVER persisted
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
