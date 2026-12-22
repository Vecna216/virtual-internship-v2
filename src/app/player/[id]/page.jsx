
"use client";
import React, { useState, useEffect, use } from "react";
import Searchbar from "@/components/searchbar";


export default function BookDetailsPage({ params }) {
  const { id } = use(params);
  const [book, setBook] = useState(null);
  const [duration, setDuration] = useState(null);

  useEffect(() => {
    async function fetchBook() {
      const res = await fetch(
        `https://us-central1-summaristt.cloudfunctions.net/getBook?id=${id}`,
      );
      const data = await res.json();
      setBook(data);
    }
    fetchBook();
  }, [id]);

  const handleLoadedMetadata = (e) => {
    const seconds = e.target.duration;
    if (!isNaN(seconds)) {
      const mins = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      setDuration(
        `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`,
      );
    }
  };

  if (!book) return (
    <div className="h-[calc(100vh-260px)] md:h-[calc(100vh-160px)] relative w-full overflow-y-auto animate-pulse">
      <div className="p-6 max-w-200 mx-auto">
        <div className="border-b border-[#e1e7ea] mb-8 pb-4 flex justify-end">
          <div className="h-7 md:h-8 bg-slate-200 rounded-md w-3/4" />
        </div>
        <div className="border-b border-[#e1e7ea] mb-8 pb-4">
          <div className="h-7 md:h-8 bg-slate-200 rounded-md w-3/4" />
        </div>
        <div className="space-y-6">
          <div className="space-y-2.5">
            <div className="h-4 bg-slate-200 rounded w-full" />
            <div className="h-4 bg-slate-200 rounded w-full" />
            <div className="h-4 bg-slate-200 rounded w-11/12" />
            <div className="h-4 bg-slate-200 rounded w-4/5" />
          </div>
          <div className="space-y-2.5">
            <div className="h-4 bg-slate-200 rounded w-full" />
            <div className="h-4 bg-slate-200 rounded w-10/12" />
            <div className="h-4 bg-slate-200 rounded w-full" />
            <div className="h-4 bg-slate-200 rounded w-3/4" />
          </div>
          <div className="space-y-2.5">
            <div className="h-4 bg-slate-200 rounded w-11/12" />
            <div className="h-4 bg-slate-200 rounded w-full" />
            <div className="h-4 bg-slate-200 rounded w-2/3" />
          </div>
        </div>

      </div>
    </div>
  );

  return (
    <div className='relative flex flex-col ml-0 w-full md:ml-50 md:w-[calc(100%-200px)] transition-all duration-300'>
      <Searchbar />
      <div className=" h-[calc(100vh-260px)] md:h-[calc(100vh-160px)] relative w-full overflow-y-auto">
        <div className="p-6 max-w-200 mx-auto">
          <div className="text-xl md:text-2xl text-brand-navy border-b border-[#e1e7ea] mb-8 pb-4 leading-normal font-bold">{book.title}</div>
          <div className="text-sm md:text text-brand-navy whitespace-pre-line">{book.summary}</div>
        </div>
      </div>
    </div>
  );
}
