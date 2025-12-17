import { createSlice } from "@reduxjs/toolkit";

const FINANCIA_ACCESS_TOKEN = "FINANCIA_ACCESS_TOKEN";
const FINANCIA_TOKEN_TYPE = "FINANCIA_TOKEN_TYPE";

const initialState = {
    user: JSON.parse(localStorage.getItem("FINANCIA_user")) || {},
    isAuthenticated: !!JSON.parse(localStorage.getItem("FINANCIA_user")),
    tokens: {
        access_token: localStorage.getItem(FINANCIA_ACCESS_TOKEN),
        token_type: localStorage.getItem(FINANCIA_TOKEN_TYPE),
    },
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setUser: (state, action) => {
            state.user = action.payload;
            state.isAuthenticated = true;
            localStorage.setItem("FINANCIA_user", JSON.stringify(action.payload))
        },
        clearUser: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            state.tokens = {}
            localStorage.removeItem(FINANCIA_ACCESS_TOKEN)
            localStorage.removeItem(FINANCIA_TOKEN_TYPE)
        },
        setTokens: (state, action) => {
            state.tokens = { ...state.tokens, ...action.payload };
            localStorage.setItem(FINANCIA_ACCESS_TOKEN, action.payload.access_token)
            localStorage.setItem(FINANCIA_TOKEN_TYPE, action.payload.token_type)
        },
    },
});

export const authActions = authSlice.actions;
export default authSlice;
