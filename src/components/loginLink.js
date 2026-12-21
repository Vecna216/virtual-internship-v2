"use client";

import React from "react";
import { useDispatch } from "react-redux";
import { Open } from "@/features/modal/modalSlice"; // Adjust path if needed

const LoginLink = () => {
  const dispatch = useDispatch();

  return (
    <li
      onClick={() => dispatch(Open())}
      className="cursor-pointer hover:text-brand-lightgreen text-brand-navy transition-colors duration-100"
    >
      Login
    </li>
  );
};

export default LoginLink;
