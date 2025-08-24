import { createSlice } from '@reduxjs/toolkit';
import { useSelector } from 'react-redux';

const initialState = {
  name: '',
};

const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    changeFilter(state, action) {
      state.name = action.payload;
    },
  },
});

export const selectFilterName = (state) => state.filters.name;

export const useFilterName = () => useSelector(selectFilterName);

export const { changeFilter } = filtersSlice.actions;

export default filtersSlice.reducer;
