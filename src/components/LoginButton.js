"use client";

import React from "react";
import { useDispatch } from "react-redux";
import { Open } from "@/features/modal/modalSlice";

function LoginButton({ variant = "button" }) {
  const dispatch = useDispatch();

  if (variant === "nav") {
    return (
      <li
        onClick={() => dispatch(Open())}
        className="cursor-pointer hover:text-brand-lightgreen text-brand-navy transition-colors duration-100"
      >
        Login
      </li>
    );
  }

  return (
    <button
      onClick={() => dispatch(Open())}
      className="max-w-75 flex items-center w-full bg-brand-lightgreen h-10 text-brand-navy justify-center hover:bg-brand-green active:translate-y-px transition-transform cursor-pointer"
    >
      Login
    </button>
  );
}

export default LoginButton;
