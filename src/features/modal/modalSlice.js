import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isOpen: false,
  isAccount: true, // true = Login view, false = Sign Up view
};

export const modalSlice = createSlice({
  name: 'modal',
  initialState,
  reducers: {
    Open: (state) => {
      state.isOpen = true;
    },
    Close: (state) => {
      state.isOpen = false;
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

export const { Open, Close, YesAccount, NoAccount, toggleSidebar, closeSidebar } = modalSlice.actions;
export default modalSlice.reducer;
