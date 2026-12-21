'use client';

import { useState } from 'react';
import { FaRegBookmark, FaBookmark } from "react-icons/fa";

export default function BookmarkToggle({
  initialBookmarked = false,
  onToggle,
}) {
  const [isBookmarked, setIsBookmarked] = useState(initialBookmarked);

  const handleClick = () => {
    const nextState = !isBookmarked;
    setIsBookmarked(nextState);
    if (onToggle) onToggle(nextState);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
      className={`flex items-center gap-2 font-medium transition-colors cursor-pointer ${
        isBookmarked
          ? 'text-blue-600 hover:text-blue-700'
          : 'text-blue-600 hover:text-blue-800'
      }`}
    >
      {isBookmarked ? (
        <>
          <FaBookmark className="w-5 h-5" />
          <span>Saved in My Library</span>
        </>
      ) : (
        <>
          <FaRegBookmark className="w-5 h-5" />
          <span>Add title to My Library</span>
        </>
      )}
    </button>
  );
}