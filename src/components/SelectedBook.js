/* eslint-disable @next/next/no-img-element */
"use client";

import React, { useEffect, useState, useRef } from "react";
import { FaPlay, FaPause } from "react-icons/fa";



const SelectedBook = () => {
  const [book, setBook] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);

  useEffect(() => {
    const fetchSelectedBook = async () => {
      try {
        const res = await fetch(
          "https://us-central1-summaristt.cloudfunctions.net/getBooks?status=selected"
        );
        const data = await res.json();
        setBook(data[0]);
      } catch (error) {
        console.error("Failed to fetch selected book:", error);
      }
    };

    fetchSelectedBook();
  }, []);

  const togglePlay = (e) => {
    e.preventDefault();
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const formatTime = (time) => {
    if (!time || isNaN(time)) return "0 mins 0 secs";
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins} mins ${secs} secs`;
  };

  if (!book) {
    return (<div className="flex flex-col md:flex-row justify-between bg-[#fbefd6]/60 rounded-md p-6 gap-6 animate-pulse">
    <div className="md:w-[40%] space-y-2.5">
      <div className="h-4 bg-[#e1e7ea] rounded w-full" />
      <div className="h-4 bg-[#e1e7ea] rounded w-5/6" />
      <div className="h-4 bg-[#e1e7ea] rounded w-3/4" />
    </div>
    <div className="hidden md:block w-px bg-[#bac8ce]/50" />
    <div className="flex gap-4 md:w-[60%]">
      <div className="w-36 h-36 shrink-0 bg-[#e1e7ea] rounded" />
      <div className="flex flex-col justify-between flex-1">
        <div className="space-y-2">
          <div className="h-5 bg-[#e1e7ea] rounded w-3/4" />
          <div className="h-4 bg-[#e1e7ea] rounded w-1/2" />
        </div>

        <div className="flex items-center gap-3 mt-4">
          <div className="w-10 h-10 rounded-full bg-[#e1e7ea] shrink-0" />
          <div className="h-4 bg-[#e1e7ea] rounded w-24" />
        </div>
      </div>
    </div>
  </div>);
  }

  return (
    <div className="selected__book-wrapper">
      <audio
        ref={audioRef}
        src={book.audioLink}
        onLoadedMetadata={(e) => setDuration(e.target.duration)}
        onEnded={() => setIsPlaying(false)}
      />

      <a
        href={`/book/${book.id}`}
        className="flex flex-col md:flex-row justify-between bg-[#fbefd6] rounded-md p-6 gap-6"
      >
        <div className="text-brand-navy md:w-[40%]">{book.subTitle}</div>

        <div className="hidden md:block w-px bg-[#bac8ce]" />

        <div className="flex gap-4 md:w-[60%]">
          <figure className="w-36 h-36 shrink-0">
            <img
              src={book.imageLink}
              alt={book.title}
              className="w-full h-full object-contain"
            />
          </figure>

          <div className="flex flex-col justify-between">
            <div>
              <div className="font-bold text-brand-navy text-lg">
                {book.title}
              </div>
              <div className="text-sm text-brand-gray mt-1">{book.author}</div>
            </div>

            <div className="flex items-center gap-3 mt-4">
              <button
                type="button"
                onClick={togglePlay}
                className="w-10 h-10 rounded-full bg-brand-navy text-white flex items-center justify-center cursor-pointer"
                aria-label={isPlaying ? "Pause audio" : "Play audio"}
              >
                {isPlaying ? <FaPause /> : <FaPlay className="ml-0.5" />}
              </button>
              <div className="text-sm font-medium text-brand-navy">
                {formatTime(duration)}
              </div>
            </div>
          </div>
        </div>
      </a>
    </div>
  );
};

export default SelectedBook;
