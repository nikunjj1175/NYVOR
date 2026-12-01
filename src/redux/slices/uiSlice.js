import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  isMobileNavOpen: false,
  catalogueFilters: {
    search: "",
    categorySlug: "",
    sort: "newest",
  },
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openMobileNav(state) {
      state.isMobileNavOpen = true;
    },
    closeMobileNav(state) {
      state.isMobileNavOpen = false;
    },
    toggleMobileNav(state) {
      state.isMobileNavOpen = !state.isMobileNavOpen;
    },
    setCatalogueFilters(state, action) {
      state.catalogueFilters = {
        ...state.catalogueFilters,
        ...action.payload,
      };
    },
    resetCatalogueFilters(state) {
      state.catalogueFilters = initialState.catalogueFilters;
    },
  },
});

export const {
  openMobileNav,
  closeMobileNav,
  toggleMobileNav,
  setCatalogueFilters,
  resetCatalogueFilters,
} = uiSlice.actions;

export default uiSlice.reducer;
