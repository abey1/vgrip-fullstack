import { createSlice } from "@reduxjs/toolkit";

import { createAsyncThunk } from "@reduxjs/toolkit";

import type{ CampaignResponseDto } from "./campaign.types";
import  {CampaignStatus, ExecutionFrequency} from "../../enums/app.enum";
import type { KeywordResponseDto } from "../keywords/keyword.types";

import { CampaignKeywordStatus } from "../../enums/app.enum";

import {updateCampaign as updateCampaignApi} from "./campaign.api";
import type { UpdateCampaignDto } from "./campaign.types";
import {toast} from "sonner";
import {getCampaigns as getCampaignsApi } from "./campaign.api";


export const getCampaigns = createAsyncThunk('campaigns/getCampaigns', async () => {
    const response = await getCampaignsApi();
    return response as CampaignResponseDto[];
});

export const updateCampaign = createAsyncThunk('campaigns/updateCampaign', async (campaign: UpdateCampaignDto) => {
    const response = await updateCampaignApi(campaign);
    return response as CampaignResponseDto;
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
            state.allCampaigns = action.payload;
            state.status = 'succeeded';
        })
        .addCase(getCampaigns.rejected, (state, action) => {
            state.error = action.error.message || "";
            state.status = 'failed';
        })
        .addCase(getCampaigns.pending, (state) => {
            state.status = 'loading';
            state.error = "";
        })
        .addCase(updateCampaign.fulfilled, (state, action) => {
            state.allCampaigns = state.allCampaigns.map((campaign) => campaign.id === action.payload.id ? action.payload : campaign);
            toast.dismiss();
            toast.success("Campaign updated successfully");
            state.status = 'succeeded';
        })
        .addCase(updateCampaign.rejected, (state, action) => {
            state.error = action.error.message || "";
            toast.dismiss();
            toast.error("Failed to update campaign");
            state.status = 'failed';
        })
        .addCase(updateCampaign.pending, (state) => {
            state.status = 'loading';
            toast.dismiss();
            toast.loading("Updating campaign...");
            state.error = "";
        });
    }
});

export default campaignSlice.reducer;
export const {  } = campaignSlice.actions;