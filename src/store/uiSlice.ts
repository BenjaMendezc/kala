import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface UiState {
  searchTerm: string;
  currentPage: number;
  pageSize: number;
}

const initialState: UiState = {
  searchTerm: '',
  currentPage: 1,
  pageSize: 30,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload;
      state.currentPage = 1; // Reset to first page on search
    },
    clearSearchTerm: (state) => {
      state.searchTerm = '';
      state.currentPage = 1;
    },
    setPagination: (state, action: PayloadAction<{ current: number; pageSize: number }>) => {
      state.currentPage = action.payload.current;
      state.pageSize = action.payload.pageSize;
    },
  },
});

export const { setSearchTerm, clearSearchTerm, setPagination } = uiSlice.actions;

export default uiSlice.reducer;
