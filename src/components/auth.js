"use client";

import React, { useState } from "react";
import { FaTimes } from "react-icons/fa";
import { useSelector, useDispatch } from "react-redux";
import { useRouter, usePathname } from "next/navigation";
import { Close, YesAccount, NoAccount } from "@/features/modal/modalSlice";
import { auth, db } from "../components/Firebase";
import { doc, setDoc } from "firebase/firestore";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInAnonymously,
  signOut,
} from "firebase/auth";

export default function Auth() {
  const isOpen = useSelector((state) => state.modal.isOpen);
  const isAccount = useSelector((state) => state.modal.isAccount);
  const isSubscribing = useSelector((state) => state.modal.isSubscribing);
  const selectedPlan = useSelector((state) => state.modal.selectedPlan);

  const dispatch = useDispatch();
  const router = useRouter();
  const pathname = usePathname();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;
  const saveSubscriptionStatus = async (user) => {
    if (!isSubscribing || !user) return;

    await setDoc(
      doc(db, "users", user.uid),
      {
        isSubscribed: true,
        plan: selectedPlan,
        subscribedAt: new Date().toISOString(),
      },
      { merge: true }
    );
  };

  const handleGuestLogin = async () => {
    setError("");
    setSuccessMessage("");
    setLoading(true);
    try {
      const userCredential = await signInAnonymously(auth);
      await saveSubscriptionStatus(userCredential.user);

      dispatch(Close());
      if (pathname === "/" || isSubscribing) {
        router.push("/for-you");
      }
    } catch (err) {
      setError(err.message.replace("Firebase: ", ""));
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccessMessage("");
    setLoading(true);

    try {
      if (isAccount) {
        const userCredential = await signInWithEmailAndPassword(
          auth,
          email,
          password
        );
        await saveSubscriptionStatus(userCredential.user);

        setEmail("");
        setPassword("");
        dispatch(Close());
        if (pathname === "/" || isSubscribing) {
          router.push("/for-you");
        }
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        await signOut(auth);
        setPassword("");
        setSuccessMessage("Account created! Please log in.");
        dispatch(YesAccount());
      }
    } catch (err) {
      setError(err.message.replace("Firebase: ", ""));
    } finally {
      setLoading(false);
    }
  };

  const toggleMode = () => {
    setError("");
    setSuccessMessage("");
    dispatch(isAccount ? NoAccount() : YesAccount());
  };

  return (
    <div
      onClick={() => dispatch(Close())}
      className="fixed top-0 left-0 h-full w-full bg-black/75 flex justify-center items-center flex-col z-9999"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-100 bg-white rounded-lg shadow-[0_0_10px_rgba(0,0,0,0.2)] z-9999 overflow-hidden"
      >
        <div className="pt-12 pb-8 px-6">
          <div className="text-center text-xl font-bold text-brand-navy mb-6">
            {isAccount ? "Log in to Summarist" : "Sign up to Summarist"}
          </div>

          {error && (
            <div className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded p-2 text-center">
              {error.includes("auth/invalid-credential")
                ? "Invalid credentials"
                : error}
            </div>
          )}

          {successMessage && (
            <div className="mb-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded p-2 text-center">
              {successMessage}
            </div>
          )}

          {isAccount && (
            <>
              <button
                type="button"
                onClick={handleGuestLogin}
                disabled={loading}
                className="flex bg-[#3a579d] relative text-white justify-center w-full h-10 items-center rounded text-base hover:bg-[#25396b] transition-colors duration-[0.2ms] cursor-pointer disabled:opacity-50"
              >
                <figure>
                  <svg
                    className="w-6 h-6 fill-white absolute left-2 top-2"
                    stroke="currentColor"
                    fill="currentColor"
                    strokeWidth="0"
                    viewBox="0 0 448 512"
                    height="1em"
                    width="1em"
                    xmlns="http://w3.org"
                  >
                    <path d="M224 256c70.7 0 128-57.3 128-128S294.7 0 224 0 96 57.3 96 128s57.3 128 128 128zm89.6 32h-16.7c-22.2 10.2-46.9 16-72.9 16s-50.6-5.8-72.9-16h-16.7C60.2 288 0 348.2 0 422.4V464c0 26.5 21.5 48 48 48h352c26.5 0 48-21.5 48-48v-41.6c0-74.2-60.2-134.4-134.4-134.4z"></path>
                  </svg>
                </figure>
                <div>{loading ? "Logging in..." : "Login as a Guest"}</div>
              </button>
              <div className="relative flex items-center py-5">
                <div className="grow border-t border-gray-300"></div>
                <span className="shrink mx-4 text-sm text-gray-500">or</span>
                <div className="grow border-t border-gray-300"></div>
              </div>
            </>
          )}

          <form
            onSubmit={handleSubmit}
            className="flex flex-col gap-4 items-center"
          >
            <input
              className="h-10 outline-none border-2 border-[#bac8ce] rounded-sm py-0 px-3 w-full"
              type="email"
              required
              placeholder="Email Address"
              value={email}
              autoComplete="email"
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              className="h-10 outline-none border-2 border-[#bac8ce] rounded-sm py-0 px-3 w-full"
              type="password"
              required
              placeholder="Password"
              value={password}
              autoComplete="current-password"
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="submit"
              disabled={loading}
              className="max-w-100 flex items-center w-full rounded-sm bg-brand-lightgreen h-10 text-brand-navy justify-center hover:bg-brand-green active:translate-y-px transition-transform cursor-pointer disabled:opacity-50"
            >
              {loading ? "Please wait..." : isAccount ? "Login" : "Sign up"}
            </button>
          </form>
        </div>

        <div
          onClick={toggleMode}
          className="h-10 text-center text-brand-blue w-full bg-footer-light hover:bg-[#e1e9e8] text-base flex justify-center items-center cursor-pointer"
        >
          {isAccount ? "Don't have an account?" : "Already have an account?"}
        </div>

        <div
          onClick={() => dispatch(Close())}
          className="absolute top-3 right-3 cursor-pointer"
        >
          <FaTimes className="w-7 h-7" />
        </div>
      </div>
    </div>
  );
}

