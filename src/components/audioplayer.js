/* eslint-disable @next/next/no-img-element */
"use client";
import React, { useState, useEffect, useRef } from "react";
import { useParams } from "next/navigation";
import { MdOutlineReplay10, MdOutlineForward10 } from "react-icons/md";
import { FaPlayCircle, FaPauseCircle } from "react-icons/fa";

const Audioplayer = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const audioRef = useRef(null);
  const progressBarRef = useRef(null);

  useEffect(() => {
    if (!id) return;

    async function fetchBook() {
      const res = await fetch(
        `https://us-central1-summaristt.cloudfunctions.net/getBook?id=${id}`,
      );
      const data = await res.json();
      setBook(data);
    }
    fetchBook();
  }, [id]);

  const formatTime = (timeInSeconds) => {
    if (isNaN(timeInSeconds) || timeInSeconds === 0) return "00:00";
    const mins = Math.floor(timeInSeconds / 60);
    const secs = Math.floor(timeInSeconds % 60);
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleLoadedMetadata = () => {
    const seconds = audioRef.current.duration;
    setDuration(seconds);
    if (progressBarRef.current) {
      progressBarRef.current.max = seconds;
    }
  };

  const togglePlayPause = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const skipTime = (amount) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = Math.min(
      Math.max(0, audioRef.current.currentTime + amount),
      duration
    );
    setCurrentTime(audioRef.current.currentTime);
  };

  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
  };

  const handleProgressChange = (e) => {
    const newTime = Number(e.target.value);
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const progressPercent = duration ? (currentTime / duration) * 100 : 0;

  return (
    <div className="w-full h-45 md:h-25 py-4 md:py-0 px-6 md:px-10 flex flex-col md:flex-row z-9998 fixed items-center justify-between bg-[#042330] bottom-0">
      {book && (
        <>
          <audio
            ref={audioRef}
            src={book.audioLink}
            onLoadedMetadata={handleLoadedMetadata}
            onTimeUpdate={handleTimeUpdate}
            onEnded={() => setIsPlaying(false)}
          />
          <div className="w-full md:w-1/3 flex gap-4 justify-center md:justify-start">
            <figure className="h-12 w-12 min-w-12">
              <img
                className="w-full h-full object-cover"
                src={book.imageLink}
                alt={book.title}
              />
            </figure>
            <div className="flex flex-col gap-1 justify-center">
              <div className="text-white text-sm">{book.title}</div>
              <div className="text-gray-400 text-sm">{book.author}</div>
            </div>
          </div>
          <div className="w-full md:w-1/3 flex gap-4 justify-center">
            <div className="flex items-center justify-center gap-6">
              <button
                onClick={() => skipTime(-10)}
                className="rounded-full cursor-pointer text-white hover:opacity-80 transition"
                aria-label="Rewind 10 seconds"
              >
                <MdOutlineReplay10 className="w-7 h-7" />
              </button>

              <button
                onClick={togglePlayPause}
                className="rounded-full cursor-pointer text-white hover:scale-105 transition"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <FaPauseCircle className="w-10 h-10" />
                ) : (
                  <FaPlayCircle className="w-10 h-10" />
                )}
              </button>

              <button
                onClick={() => skipTime(10)}
                className="rounded-full cursor-pointer text-white hover:opacity-80 transition"
                aria-label="Forward 10 seconds"
              >
                <MdOutlineForward10 className="w-7 h-7" />
              </button>
            </div>
          </div>
          <div className="w-full md:w-1/3 flex items-center gap-3 justify-center md:justify-end">
            <span className="text-white text-xs w-10 text-right">
              {formatTime(currentTime)}
            </span>

            <input
              ref={progressBarRef}
              type="range"
              min="0"
              max={duration || 0}
              value={currentTime}
              onChange={handleProgressChange}
              style={{
                background: `linear-gradient(to right, #2bd97c ${progressPercent}%, #6d787d ${progressPercent}%)`,
              }}
              className="w-full max-w-64 h-1 rounded-lg appearance-none cursor-pointer accent-white"
            />

            <span className="text-white text-xs w-10">
              {formatTime(duration)}
            </span>
          </div>
        </>
      )}
    </div>
  );
};

export default Audioplayer;
