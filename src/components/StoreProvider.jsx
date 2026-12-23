"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import { onAuthStateChanged } from "firebase/auth";
import { collection, query, where, getDocs } from "firebase/firestore";
import { auth, db } from "./Firebase";
import modalReducer from "../features/modal/modalSlice";
import userReducer, { setUser, clearUser } from "../features/user/userSlice";

export const store = configureStore({
  reducer: {
    modal: modalReducer,
    user: userReducer,
  },
});

export default function StoreProvider({ children }) {
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      if (currentUser) {
        let subscriptionStatus = "Basic";

        try {
          const subsRef = collection(db, "customers", currentUser.uid, "subscriptions");
          const q = query(subsRef, where("status", "in", ["trialing", "active"]));
          const querySnapshot = await getDocs(q);

          if (!querySnapshot.empty) {
            const subData = querySnapshot.docs[0].data();
            subscriptionStatus = subData.items?.[0]?.price?.product?.name || "Premium";
          }
        } catch (error) {
          console.error("Error fetching subscription:", error);
        }

        store.dispatch(
          setUser({
            uid: currentUser.uid,
            email: currentUser.email,
            subscriptionStatus,
          })
        );
      } else {
        store.dispatch(clearUser());
      }
    });

    return () => unsubscribe();
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
