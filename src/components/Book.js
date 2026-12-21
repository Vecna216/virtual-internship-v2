/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CiStar, CiClock2 } from "react-icons/ci";

const Book = ({ book }) => {
  const [duration, setDuration] = useState(null);

  const handleLoadedMetadata = (e) => {
    const seconds = e.target.duration;
    if (!isNaN(seconds)) {
      const mins = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      setDuration(`${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`);
    }
  };

  return (
    <Link
      href={`/book/${book.id}`}
      className="relative snap-start shrink-0 w-52 p-4 rounded-md hover:bg-footer-light transition-colors flex flex-col justify-between"
    >
      {book.audioLink && (
        <audio
          src={book.audioLink}
          preload="metadata"
          onLoadedMetadata={handleLoadedMetadata}
        />
      )}

      <div>
        <div
          className={`text-[10px] font-medium px-2 py-0.5 rounded-full w-fit ml-auto mb-2 ${
            book.subscriptionRequired
              ? "bg-brand-navy text-white"
              : "invisible"
          }`}
        >
          Premium
        </div>
        <figure className="w-43 h-43 mx-auto mb-3">
          <img
            src={book.imageLink}
            alt={book.title}
            className="w-full h-full object-contain"
          />
        </figure>
        <h3 className="font-bold text-brand-navy text-base mb-2">
          {book.title}
        </h3>
        <p className="text-sm text-brand-gray font-light mb-2">{book.author}</p>
        <p className="text-sm text-brand-gray mb-2">
          {book.subTitle}
        </p>
      </div>
      <div className="flex gap-2 text-xs text-brand-gray">
        <div className="flex items-center gap-1">
          <CiClock2 className="text-sm" />
          <span>{duration || "--:--"}</span>
        </div>
        <div className="flex items-center gap-1">
          <CiStar className="text-sm" />
          <span>{book.averageRating}</span>
        </div>
      </div>
    </Link>
  );
};

export default Book;

