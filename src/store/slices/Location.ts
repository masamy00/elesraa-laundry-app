import {createAsyncThunk, createSlice} from '@reduxjs/toolkit';
import {getCurrentLocation} from "@/utils/location";

export const fetchLocation = createAsyncThunk(
    'location/fetchLocation',
    async (_, thunkAPI) => {
        try {
            return await getCurrentLocation();
        } catch (error) {
            return thunkAPI.rejectWithValue(error);
        }
    }
);

interface LocationState {
    loading: boolean;
    lat: number;
    lng: number;
    error: any;
}

const initialState: LocationState = {
    loading: false,
    lat: 100, // To start with out of bounds
    lng: 200, // To start with out of bounds
    error: null,
};

const location = createSlice({
    name: 'location',
    initialState,
    reducers: {
        setLocation: (state, action) => {
            state.lat = action.payload.lat;
            state.lng = action.payload.lng;
        }
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchLocation.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchLocation.fulfilled, (state, action) => {
                state.loading = false;
                state.lat = action.payload.coords.latitude;
                state.lng = action.payload.coords.longitude;
            })
            .addCase(fetchLocation.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });

    },
});

export const {setLocation} = location.actions;
export default location.reducer;
