/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { auth } from "../components/Firebase";
import { Open, toggleSidebar } from "../features/modal/modalSlice";
import logo from "../../public/logo.png";
import { BsHouse } from "react-icons/bs";
import { CiBookmark, CiLogout, CiLogin } from "react-icons/ci";
import { FaHighlighter } from "react-icons/fa";
import { IoIosSearch } from "react-icons/io";
import { GoGear } from "react-icons/go";
import { LuCircleHelp } from "react-icons/lu";

const Sidebar = ({ className = "h-full" }) => {
  const [user, setUser] = useState(null);
  const dispatch = useDispatch();

  const isSidebarOpen = useSelector((state) => state.modal.isSidebarOpen);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleAuthClick = async () => {
    if (user) {
      await signOut(auth);
    } else {
      dispatch(Open());
    }
  };

  return (
    <>
      {isSidebarOpen && (
        <div
          onClick={() => dispatch(toggleSidebar())}
          className="fixed inset-0 bg-black/50 z-999 md:hidden"
        />
      )}

      <div
        className={`bg-footer-light w-[80%] md:w-50 fixed top-0 left-0 z-1000 ${className} transition-all duration-300 ease-in-out ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div className="flex items-center justify-center h-15 pt-4 max-w-40 mx-auto">
          <img src={logo.src}></img>
        </div>
        <div className="flex flex-col justify-between h-[calc(100%-60px)] pb-5 overflow-y-auto">
          <div className="flex-1 mt-10">
            <a
              className="flex items-center text-center h-14 text-brand-navy mb-2 cursor-pointer"
              href="/for-you"
            >
              <div className="active:bg-brand-green active:w-1.25 active:h-full mr-4"></div>
              <BsHouse className="w-6 h-6 fill-brand-navy items-center mr-2" />
              For you
            </a>
            <div className="flex items-center h-14 text-brand-navy mb-2 cursor-not-allowed">
              <div className="active:bg-brand-green active:w-1.25 active:h-full mr-4"></div>
              <CiBookmark className="w-6 h-6 fill-brand-navy mr-2 items-center" />
              My Library
            </div>
            <div className="flex items-center h-14 text-brand-navy mb-2 cursor-not-allowed">
              <div className="active:bg-brand-green active:w-1.25 active:h-full mr-4"></div>
              <FaHighlighter className="w-6 h-6 fill-brand-navy mr-2 items-center" />
              Highlights
            </div>
            <div className="flex items-center h-14 text-brand-navy mb-2 cursor-not-allowed">
              <div className="active:bg-brand-green active:w-1.25 active:h-full mr-4"></div>
              <IoIosSearch className="w-6 h-6 fill-brand-navy mr-2 items-center" />
              Search
            </div>
          </div>
          <div className="sidebar__bottom">
            <a
              href="/settings"
              className="flex items-center h-14 text-brand-navy mb-2 cursor-pointer"
            >
              <div className="active:bg-brand-green active:w-1.25 active:h-full mr-4"></div>
              <GoGear className="w-6 h-6 fill-brand-navy mr-2 items-center" />
              Settings
            </a>
            <div className="flex items-center h-14 text-brand-navy mb-2 cursor-not-allowed">
              <div className="active:bg-brand-green active:w-1.25 active:h-full mr-4"></div>
              <LuCircleHelp className="w-6 h-6 fill-footer-light text-brand-navy mr-2 items-center" />
              Help & Support
            </div>
            <button
              onClick={handleAuthClick}
              className="flex items-center h-14 text-brand-navy mb-2 cursor-pointer"
            >
              <div className="active:bg-brand-green active:w-1.25 active:h-full mr-4"></div>
              {user ? (
                <>
                  <CiLogout className="w-6 h-6 fill-brand-navy mr-2 items-center" />
                  Logout
                </>
              ) : (
                <>
                  <CiLogin className="w-6 h-6 fill-brand-navy mr-2 items-center" />
                  Login
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
