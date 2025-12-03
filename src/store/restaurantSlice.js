import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axiosFetch from '../service/api/custom';

export const getRestuarants = createAsyncThunk('products/get', async () => {
      const selectedRestaurant = localStorage.getItem("restaurantID");
  const response = await axiosFetch.get(
    `/restaurantmanagement/owner/all_restaurants?restaurantID=${selectedRestaurant}`,
  );
  const result = response?.data;
  return result;
});

const userRestaurant = createSlice({
  name: 'restaurants',
 initialState: {
  data: JSON.parse(localStorage.getItem('restaurants')) || [],
  status: 'idle',
},
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getRestuarants.pending, (state, action) => {
        state.status = 'loading';
      })
      .addCase(getRestuarants.fulfilled, (state, action) => {
        state.data = action.payload;
        localStorage.setItem('restaurants', JSON.stringify(action.payload));
        state.status = 'idle';
      })
      .addCase(getRestuarants.rejected, (state, action) => {
        state.status = 'error';
      });
  },
});

export default userRestaurant.reducer;
