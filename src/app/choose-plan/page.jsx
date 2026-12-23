"use client";
/* eslint-disable @next/next/no-img-element */
import Footer from "@/components/footer";
import React, { useState } from "react";
import pricing from "../../../public/pricing-top.png";
import { IoNewspaperSharp } from "react-icons/io5";
import { RiPlantFill } from "react-icons/ri";
import { FaHandshake } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { Open } from "../../features/modal/modalSlice";
import { getAuth } from "firebase/auth";
import { getCheckoutUrl } from "../../components/stripePayment";

const PRICE_IDS = {
  yearly: "price_1UpxNTC8eWttpV3Qubqc859u",
  monthly: "price_1UpxL8C8eWttpV3QmaSbnYGs",
};

const Page = () => {
  const [selectedPlan, setSelectedPlan] = useState("yearly");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();

  const handleSubscribe = async () => {
    const auth = getAuth();

    if (!auth.currentUser) {
      dispatch(
        Open({
          isSubscribing: true,
          selectedPlan: selectedPlan,
        })
      );
      return;
    }

    try {
      setLoading(true);
      const priceId = PRICE_IDS[selectedPlan];
      const checkoutUrl = await getCheckoutUrl(priceId);
      window.location.assign(checkoutUrl);
    } catch (error) {
      console.error("Failed to start Stripe checkout:", error);
      setLoading(false);
    }
  };

  return (
    <div className='w-full relative flex flex-col'>
      <div className='w-full'>
        <div className="relative text-center pt-12 mb-6 w-full before:content-[''] before:absolute before:top-0 before:left-0 before:z-1 before:w-full before:h-full before:bg-brand-navy md:before:rounded-b-[16rem]">
          <div className='relative z-10 max-w-250 mx-auto py-0 px-6'>
            <div className='text-[26px] md:text-5xl text-white font-bold mb-8 md:mb-10'>
              Get unlimited access to many amazing books to read
            </div>
            <div className='text-base md:text-xl text-white mb-8'>
              Turn ordinary moments into amazing learning opportunities
            </div>
            <figure className='flex justify-center max-w-85 mx-auto my-0 overflow-hidden rounded-t-full'>
              <img
                className='w-full block rounded-t-full'
                src={pricing.src}
                alt='Pricing preview'
              />
            </figure>
          </div>
        </div>
        <div className='max-w-200 mx-auto px-6'>
          <div className='py-10 px-0 w-full'>
            <div className='grid items-center text-center gap-6 max-w-200 mx-auto mt-0 mb-14 md:grid-cols-3'>
              <div>
                <figure className='flex justify-center mb-3'>
                  <IoNewspaperSharp className='w-15 h-15 text-brand-navy' />
                </figure>
                <div className='text-brand-gray w-full'>
                  <b>Key ideas in few min</b> with many books to read
                </div>
              </div>
              <div>
                <figure className='flex justify-center mb-3'>
                  <RiPlantFill className='w-15 h-15 text-brand-navy' />
                </figure>
                <div className='text-brand-gray w-full'>
                  <b>3 million</b> people growing with Summarist everyday
                </div>
              </div>
              <div>
                <figure className='flex justify-center mb-3'>
                  <FaHandshake className='w-15 h-15 text-brand-navy' />
                </figure>
                <div className='text-brand-gray w-full'>
                  <b>Precise recommendations</b> collections curated by experts
                </div>
              </div>
            </div>
            <div className='text-2xl md:text-[32px] text-brand-navy text-center font-bold mb-8'>
              Choose the plan that fits you
            </div>
            <div
              onClick={() => setSelectedPlan("yearly")}
              className={`flex gap-6 p-6 bg-gray-100 rounded border-4 cursor-pointer max-w-170 my-0 mx-auto transition-colors ${
                selectedPlan === "yearly"
                  ? "border-[#2be080]"
                  : "border-gray-300"
              }`}
            >
              <div className='relative size-6 shrink-0 rounded-full border-2 border-black flex items-center justify-center'>
                {selectedPlan === "yearly" && (
                  <div className='size-1.5 bg-black rounded-full'></div>
                )}
              </div>
              <div>
                <div className='text-lg font-bold text-brand-navy'>
                  Premium Plus Yearly
                </div>
                <div className='text-2xl font-bold text-brand-navy my-1'>
                  $35.00/year
                </div>
                <div className='text-sm text-gray-500'>
                  7-day free trial included
                </div>
              </div>
            </div>
            <div className='flex items-center gap-2 max-w-60 mx-auto my-6 text-sm text-gray-500'>
              <div className='h-px bg-gray-300 flex-1'></div>
              <span>or</span>
              <div className='h-px bg-gray-300 flex-1'></div>
            </div>
            <div
              onClick={() => setSelectedPlan("monthly")}
              className={`flex gap-6 p-6 bg-gray-100 rounded border-4 cursor-pointer max-w-170 my-0 mx-auto transition-colors ${
                selectedPlan === "monthly"
                  ? "border-[#2be080]"
                  : "border-gray-300"
              }`}
            >
              <div className='relative size-6 shrink-0 rounded-full border-2 border-black flex items-center justify-center'>
                {selectedPlan === "monthly" && (
                  <div className='size-1.5 bg-black rounded-full'></div>
                )}
              </div>
              <div>
                <div className='text-lg font-bold text-brand-navy'>
                  Premium Monthly
                </div>
                <div className='text-2xl font-bold text-brand-navy my-1'>
                  $8.00/month
                </div>
                <div className='text-sm text-gray-500'>No trial included</div>
              </div>
            </div>
            <button
              onClick={handleSubscribe}
              disabled={loading}
              className='max-w-75 flex items-center w-full mx-auto mt-8 bg-brand-lightgreen h-10 text-brand-navy justify-center hover:bg-brand-green active:translate-y-px transition-transform cursor-pointer disabled:opacity-50'
            >
              {loading
                ? "Loading checkout..."
                : selectedPlan === "yearly"
                ? "Start your free 7-day trial"
                : "Start your first month"}
            </button>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
};

export default Page;
