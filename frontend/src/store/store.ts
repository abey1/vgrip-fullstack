import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/auth.slice";
import campaignReducer from "../features/campaigns/campaign.slice";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        campaigns: campaignReducer,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;