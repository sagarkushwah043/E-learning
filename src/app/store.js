import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/authSlice.js";
export const appstore = configureStore({
    reducer: {
        auth: authReducer
    }



})