import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import listingReducer from './slices/listingSlice';
import trainReducer from './slices/trainSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    listings: listingReducer,
    train: trainReducer,
  },
});
