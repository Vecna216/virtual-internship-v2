"use client"

import React from "react";
import { CiSearch } from "react-icons/ci";
import { IoIosMenu } from "react-icons/io";
import { useDispatch } from "react-redux";
import { toggleSidebar } from "../features/modal/modalSlice";

const Searchbar = () => {
  const dispatch = useDispatch();

  return (
    <div className='bg-white border-b border-[#e1e7ea] h-20 z-1'>
      <div className='relative flex items-center justify-end py-0 px-8 max-w-267.5 mx-10 h-full'>
        <div className='flex items-center gap-6 max-w-85 w-full'>
          <div className='flex items-center w-full'>
            <div className='relative gap-2'>
              <input
                className='h-10 w-full min-w-85 py-0 px-4 outline-none text-[#042330] border-2 bg-footer-light border-[#e1e7ea] rounded-lg'
                placeholder='Search for books'
                type='text'
              />
              <div className='flex items-center absolute h-full right-2 top-0 justify-end border-l-2 bg-footer-light border-[#e1e7ea] pl-2'>
                <CiSearch className='w-6 h-6 fill-brand-navy' />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => dispatch(toggleSidebar())}
            aria-label="Toggle Sidebar"
            className='md:hidden flex items-center justify-center cursor-pointer'
          >
            <IoIosMenu className="w-6 h-6 fill-brand-navy" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Searchbar;
