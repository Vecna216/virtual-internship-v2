import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isOpen: false,
  isAccount: true,
  isSidebarOpen: false,
  isSubscribing: false,
  selectedPlan: 'yearly',
};

export const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    Open: (state, action) => {
      state.isOpen = true;
      if (action.payload?.isSubscribing) {
        state.isSubscribing = true;
        state.selectedPlan = action.payload.selectedPlan || 'yearly';
      } else {
        state.isSubscribing = false;
      }
    },
    Close: (state) => {
      state.isOpen = false;
      state.isSubscribing = false;
    },
    YesAccount: (state) => {
      state.isAccount = true;
    },
    NoAccount: (state) => {
      state.isAccount = false;
    },
    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen;
    },
    closeSidebar: (state) => {
      state.isSidebarOpen = false;
    },
  },
});

export const {
  Open,
  Close,
  YesAccount,
  NoAccount,
  toggleSidebar,
  closeSidebar,
} = modalSlice.actions;

export default modalSlice.reducer;
