import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

import { login as loginApi, logout as logoutApi, register as registerApi } from './auth.api'
import type { LoginDto, RegisterDto, LoginResponseDto, UserResponseDto } from './auth.types'
import { getAccessToken, setAccessToken } from '../../api/axios';

interface AuthState {
    user: UserResponseDto | null;
    username: string | null;
    password: string | null;
    status: 'idle' | 'loading' | 'success' | 'error';
    error: string | null;
    isAuthenticated: boolean;
}

const storedUser = localStorage.getItem("user");

const initialState: AuthState = {
    user: storedUser ? JSON.parse(storedUser) : null,
    username: null,
    password: null,
    status: 'idle',
    error: null,
    isAuthenticated: false,
}

export const login = createAsyncThunk(
    'auth/login',
    async (dto: LoginDto, { rejectWithValue }) => {
        try {
            const response = await loginApi(dto);
            setAccessToken( response.accessToken);
            return response;
        } catch (error: any) {
            return rejectWithValue(error);
        }
    }
)

export const register = createAsyncThunk(
    'auth/register',
    async (dto: RegisterDto, { rejectWithValue }) => {
        try {
            return await registerApi(dto);
        } catch (error: any) {
            return rejectWithValue(error);
        }
    }
)

export const logout = createAsyncThunk(
    'auth/logout',
    async () => {
        try {
            return await logoutApi();
        } catch {
        }
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers:{
        setUsername: (state, action: PayloadAction<string>) => {
            state.username = action.payload;
        },
        setPassword: (state, action: PayloadAction<string>) => {
            state.password = action.payload;
        },
        setIsAuthenticated: (state, action: PayloadAction<boolean>) => {
            state.isAuthenticated = action.payload;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(login.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(login.fulfilled, (state, action) => {
                state.status = 'success';
                state.user = action.payload.user;
                state.isAuthenticated = true;
            })
            .addCase(login.rejected, (state, action) => {
                state.status = 'error';
                state.error = action.payload as string;
            })
            .addCase(register.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(register.fulfilled, (state, action) => {
                state.status = 'success';
                state.user = action.payload.user;
            })
            .addCase(register.rejected, (state, action) => {
                state.status = 'error';
                state.error = action.payload as string;
            })
            .addCase(logout.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(logout.fulfilled, (state) => {
                state.status = 'success';
                state.user = null;
            })
            .addCase(logout.rejected, (state, action) => {
                state.status = 'error';
                state.error = action.payload as string;
            })
    }
})

export const { setUsername, setPassword,setIsAuthenticated } = authSlice.actions;
export default authSlice.reducer;