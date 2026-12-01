"use client";

import { useDispatch, useSelector } from "react-redux";
import { closeMobileNav, toggleMobileNav } from "@/redux/slices/uiSlice";

export function useUiState() {
  const dispatch = useDispatch();
  const isMobileNavOpen = useSelector((state) => state.ui.isMobileNavOpen);

  return {
    isMobileNavOpen,
    toggleMobileNav: () => dispatch(toggleMobileNav()),
    closeMobileNav: () => dispatch(closeMobileNav()),
  };
}
