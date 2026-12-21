import React from "react";

const BookSkeleton = () => {
  return (
    <div className="relative snap-start shrink-0 w-50 p-4 rounded-md flex flex-col justify-between animate-pulse">
      <div>
        <div className="h-4.75 w-14 bg-gray-200 rounded-full ml-auto mb-2" />
        <div className="w-40 h-40 mx-auto mb-3 bg-gray-200 rounded" />
        <div className="h-4 bg-gray-200 rounded w-full mb-1.5" />
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
        <div className="h-3.5 bg-gray-200 rounded w-1/2 mb-2" />
        <div className="h-3 bg-gray-200 rounded w-full mb-1" />
        <div className="h-3 bg-gray-200 rounded w-5/6 mb-2" />
      </div>
      <div className="h-3.5 bg-gray-200 rounded w-10 mt-2" />
    </div>
  );
};

export default BookSkeleton;
