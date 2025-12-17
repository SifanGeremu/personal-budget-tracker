import authSlice from "../authSlice";
import { authApi } from "../../api/authApi";

export const authReducer = {
    auth: authSlice.reducer,
    [authApi.reducerPath]: authApi.reducer,
};
