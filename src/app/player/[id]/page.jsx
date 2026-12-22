
"use client";
import React, { useState, useEffect, use } from "react";
import Searchbar from "@/components/searchbar";
import { CiStar, CiClock2 } from "react-icons/ci";
import { FaMicrophone, FaReadme } from "react-icons/fa";
import { HiLightBulb } from "react-icons/hi";
import BookmarkToggle from "@/components/Bookmark";
import BookHighlightSkeleton from "@/components/BookHighlightSkeleton";
import Link from "next/link";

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

  if (!book) return <BookHighlightSkeleton />;

  return (
    <div className='relative flex flex-col ml-0 w-full md:ml-50 md:w-[calc(100%-200px)] transition-all duration-300'>
      <Searchbar />
      <div className=" h-[calc(100vh-260px)] md:h-[calc(100vh-160px)] relative w-full overflow-y-auto"></div>
    </div>
  );
}
