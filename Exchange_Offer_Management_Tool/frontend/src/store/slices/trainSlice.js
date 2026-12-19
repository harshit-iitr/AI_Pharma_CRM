import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const fetchTrainOffers = createAsyncThunk('train/fetchOffers', async (params) => {
  const res = await api.get('/train-exchange-offers', { params });
  return res.data;
});

export const fetchTrains = createAsyncThunk('train/fetchTrains', async () => {
  const res = await api.get('/trains');
  return res.data.trains;
});

export const fetchStations = createAsyncThunk('train/fetchStations', async () => {
  const res = await api.get('/stations');
  return res.data.stations;
});

const trainSlice = createSlice({
  name: 'train',
  initialState: {
    offers: [],
    trains: [],
    stations: [],
    pagination: {},
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTrainOffers.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTrainOffers.fulfilled, (state, action) => {
        state.loading = false;
        state.offers = action.payload.data || [];
        state.pagination = action.payload;
      })
      .addCase(fetchTrainOffers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchTrains.fulfilled, (state, action) => {
        state.trains = action.payload;
      })
      .addCase(fetchStations.fulfilled, (state, action) => {
        state.stations = action.payload;
      });
  },
});

export default trainSlice.reducer;
