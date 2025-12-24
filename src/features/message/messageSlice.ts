import {createSlice} from "@reduxjs/toolkit";
import {fetchWeather} from "../api/weatherAction.ts";

const messageSlice = createSlice({
    name: 'message',
    initialState: 'Enter city name',
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchWeather.pending, ()=> 'Pending...')
            .addCase(fetchWeather.rejected, () => 'Enter correct city name')
            .addCase(fetchWeather.fulfilled, (_state, action) => action.payload.cod === 200 ? '' : 'Enter correct city name')
    }
})

export default messageSlice.reducer;