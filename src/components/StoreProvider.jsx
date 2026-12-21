"use client";

import { Provider } from "react-redux";
import { store } from "@/app/store"; // Update this path if your store.js is elsewhere

export default function StoreProvider({ children }) {
  return <Provider store={store}>{children}</Provider>;
}
