/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { CiSearch } from "react-icons/ci";
import { IoIosMenu } from "react-icons/io";
import { useDispatch } from "react-redux";
import { toggleSidebar } from "../features/modal/modalSlice";

const Searchbar = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (!query.trim()) return;

    const timer = setTimeout(async () => {
      setIsLoading(true);
      try {
        const res = await fetch(
          `https://us-central1-summaristt.cloudfunctions.net/getBooksByAuthorOrTitle?search=${encodeURIComponent(query)}`
        );
        const data = await res.json();
        setResults(data);
        setIsOpen(true);
      } catch (error) {
        console.error("Error searching books:", error);
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (!value.trim()) {
      setResults([]);
      setIsOpen(false);
    }
  };

  const handleSelectBook = (id) => {
    setIsOpen(false);
    setQuery("");
    router.push(`/book/${id}`);
  };

  return (
    <header className="sticky top-0 z-10 h-20 w-full border-b border-[#e1e7ea] bg-white">
      <div className="mx-auto flex h-full max-w-267.5 items-center justify-end px-4 sm:px-8">
        <div className="flex w-full max-w-85 items-center gap-4 sm:gap-6">
          <div ref={searchRef} className="relative flex w-full items-center">
            <input
              type="text"
              value={query}
              onChange={handleInputChange}
              onFocus={() => query.trim() && setIsOpen(true)}
              placeholder="Search for books"
              className="h-10 w-full rounded-lg border-2 border-[#e1e7ea] bg-footer-light pl-4 pr-12 text-[#042330] outline-none transition-colors focus:border-brand-navy"
            />
            <div className="pointer-events-none absolute right-0 top-0 flex h-full items-center border-l-2 transition-colors focus:border-brand-navy border-[#e1e7ea] px-3">
              <CiSearch className="h-6 w-6 fill-brand-navy " />
            </div>
            {isOpen && (
              <div className="absolute left-0 top-12 z-20 max-h-80 w-full overflow-y-auto rounded-lg border border-[#e1e7ea] bg-white shadow-lg">
                {isLoading ? (
                  <div className="p-4 text-sm text-gray-500">Searching...</div>
                ) : results.length > 0 ? (
                  results.map((book) => (
                    <button
                      key={book.id}
                      type="button"
                      onClick={() => handleSelectBook(book.id)}
                      className="flex w-full cursor-pointer items-center gap-3 border-b border-[#e1e7ea] p-3 text-left transition-colors last:border-none hover:bg-gray-50"
                    >
                      {book.imageLink && (
                        <img
                          src={book.imageLink}
                          alt={book.title}
                          className="h-12 w-9 shrink-0 object-cover"
                        />
                      )}
                      <div className="overflow-hidden">
                        <p className="truncate text-sm font-semibold text-[#042330]">
                          {book.title}
                        </p>
                        {book.author && (
                          <p className="truncate text-xs text-gray-500">
                            {book.author}
                          </p>
                        )}
                      </div>
                    </button>
                  ))
                ) : (
                  <div className="p-4 text-sm text-gray-500">No books found</div>
                )}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() => dispatch(toggleSidebar())}
            aria-label="Toggle Sidebar"
            className="flex shrink-0 cursor-pointer items-center justify-center md:hidden"
          >
            <IoIosMenu className="h-6 w-6 fill-brand-navy" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Searchbar;
