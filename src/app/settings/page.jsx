"use client";
/* eslint-disable @next/next/no-img-element */
import React from "react";
import { useSelector } from "react-redux";
import Link from "next/link";
import Searchbar from "@/components/searchbar";
import LoginButton from "@/components/LoginButton";
import login from "../../../public/login.png";

const Page = () => {
  const { user, loading } = useSelector((state) => state.user);

  const isBasic = !user?.subscriptionStatus || user.subscriptionStatus === "Basic";

  return (
    <div className="w-full ml-0 md:ml-50 md:w-[calc(100%-200px)] flex flex-col">
      <Searchbar />
      <div className="w-full py-10 px-0">
        <div className="max-w-267.5 w-full my-0 mx-auto py-0 px-6">
          <div className="text-left border-b border-[#e1e7ea] pb-4 text-2xl md:text-[32px] text-brand-navy mb-8 font-bold">
            Settings
          </div>

          {loading ? (
            <div className="text-brand-navy">Loading account details...</div>
          ) : !user ? (
            <div className="max-w-120 flex flex-col items-center mx-auto">
              <img
                className="w-full h-full"
                src={login.src}
                alt="Log in illustration"
              />
              <div className="text-2xl font-bold text-brand-navy text-center mb-4">
                Log in to your account to see your details.
              </div>
              <LoginButton />
            </div>
          ) : (
            <>
              <div className="flex flex-col items-start gap-2 mb-8 border-b border-[#e1e7ea] pb-6">
                <div className="text-lg font-bold text-brand-navy">
                  Your Subscription Status
                </div>
                <div className="text-brand-navy mb-2">
                  {user.subscriptionStatus || "Basic"}
                </div>
                <Link
                  href="/choose-plan"
                  className="bg-brand-green hover:bg-brand-green text-white font-medium px-6 py-2.5 rounded transition-colors duration-200"
                >
                  {isBasic ? "Upgrade to Premium" : "Change Subscription"}
                </Link>
              </div>
              <div className="flex flex-col items-start gap-2 mb-8 border-b border-[#e1e7ea] pb-6">
                <div className="text-lg font-bold text-brand-navy">Email</div>
                <div className="text-brand-navy">{user.email}</div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Page;
