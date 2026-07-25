import { createSlice } from "@reduxjs/toolkit";

import { createAsyncThunk } from "@reduxjs/toolkit";

import type{ CampaignResponseDto } from "./campaign.types";
import  {CampaignStatus, ExecutionFrequency} from "../../enums/app.enum";
import type { KeywordResponseDto } from "../keywords/keyword.types";

import { CampaignKeywordStatus } from "../../enums/app.enum";

import {getCampaigns as getCampaignsApi } from "./campaign.api";


export const getCampaigns = createAsyncThunk('campaigns/getCampaigns', async () => {
    const response = await getCampaignsApi();
    return response as CampaignResponseDto[];
});

const allCampaigns: CampaignResponseDto[] = []


const campaignSlice = createSlice({
    name: 'campaigns',
    initialState:{
        allCampaigns,
        error: "",
        status: 'idle',
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
        
        .addCase(getCampaigns.fulfilled, (state, action) => {
            state.allCampaigns.push(...action.payload);
            state.status = 'succeeded';
        })
        .addCase(getCampaigns.rejected, (state, action) => {
            state.error = action.error.message || "";
            state.status = 'failed';
        })
        .addCase(getCampaigns.pending, (state) => {
            state.status = 'loading';
            state.error = "";
        });
    }
});

export default campaignSlice.reducer;
export const {  } = campaignSlice.actions;