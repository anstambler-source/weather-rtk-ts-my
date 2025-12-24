import {configureStore} from "@reduxjs/toolkit";
import message from "../features/message/messageSlice.ts"
import weather from "../features/weather/weatherSlice.ts"

export const store = configureStore({
    reducer: {
        message, weather
    }
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch