import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../api/axios';

export const fetchCategories = createAsyncThunk('listings/fetchCategories', async () => {
  const res = await api.get('/categories');
  return res.data.categories;
});

export const fetchListings = createAsyncThunk('listings/fetchListings', async (params) => {
  const res = await api.get('/listings', { params });
  return res.data;
});

export const fetchWishlist = createAsyncThunk('listings/fetchWishlist', async () => {
  const res = await api.get('/wishlist');
  return res.data;
});

const listingSlice = createSlice({
  name: 'listings',
  initialState: {
    categories: [],
    items: [],
    pagination: {},
    wishlist: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      })
      .addCase(fetchListings.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchListings.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload.data || [];
        state.pagination = action.payload;
      })
      .addCase(fetchListings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(fetchWishlist.fulfilled, (state, action) => {
        state.wishlist = action.payload.data || [];
      });
  },
});

export default listingSlice.reducer;
