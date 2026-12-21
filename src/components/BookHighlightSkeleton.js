import Searchbar from "./searchbar";

function BookHighlightSkeleton() {
  return (
    <div className="relative flex flex-col ml-0 w-full md:ml-50 md:w-[calc(100%-200px)] transition-all duration-300">
      <Searchbar />
      <div className="max-w-267.5 w-full mx-auto px-6">
        <div className="py-10 w-full animate-pulse">
          <div className="flex gap-4">
            {/* Left Column */}
            <div className="w-full">
              {/* Title */}
              <div className="h-9 bg-gray-200 rounded w-3/4 mb-4" />
              {/* Author */}
              <div className="h-5 bg-gray-200 rounded w-1/3 mb-4" />
              {/* Subtitle */}
              <div className="h-6 bg-gray-200 rounded w-2/3 mb-4" />

              {/* Metadata Grid */}
              <div className="border-y border-[#e1e7ea] py-4 mb-6">
                <div className="flex flex-wrap max-w-100 gap-y-3">
                  <div className="w-1/2 pr-4">
                    <div className="h-6 bg-gray-200 rounded w-32" />
                  </div>
                  <div className="w-1/2 pr-4">
                    <div className="h-6 bg-gray-200 rounded w-24" />
                  </div>
                  <div className="w-1/2 pr-4">
                    <div className="h-6 bg-gray-200 rounded w-28" />
                  </div>
                  <div className="w-1/2 pr-4">
                    <div className="h-6 bg-gray-200 rounded w-28" />
                  </div>
                </div>
              </div>

              {/* Read & Listen Buttons */}
              <div className="flex gap-4 mb-6">
                <div className="w-36 h-12 bg-gray-200 rounded" />
                <div className="w-36 h-12 bg-gray-200 rounded" />
              </div>

              {/* Bookmark Toggle */}
              <div className="h-6 bg-gray-200 rounded w-44 mb-10" />

              {/* "What's it about?" Heading */}
              <div className="h-6 bg-gray-200 rounded w-40 mb-4" />

              {/* Tags */}
              <div className="flex flex-wrap gap-4 mb-4">
                <div className="h-12 w-36 bg-gray-200 rounded" />
                <div className="h-12 w-40 bg-gray-200 rounded" />
              </div>

              {/* Book Description */}
              <div className="space-y-2.5 mb-8">
                <div className="h-4 bg-gray-200 rounded w-full" />
                <div className="h-4 bg-gray-200 rounded w-full" />
                <div className="h-4 bg-gray-200 rounded w-5/6" />
                <div className="h-4 bg-gray-200 rounded w-4/6" />
              </div>

              {/* "About the author" Heading */}
              <div className="h-6 bg-gray-200 rounded w-40 mb-4" />

              {/* Author Description */}
              <div className="space-y-2.5">
                <div className="h-4 bg-gray-200 rounded w-full" />
                <div className="h-4 bg-gray-200 rounded w-full" />
                <div className="h-4 bg-gray-200 rounded w-3/4" />
              </div>
            </div>

            {/* Right Column: Book Cover */}
            <div>
              <div className="w-75 h-75 min-w-75 bg-gray-200 rounded" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default BookHighlightSkeleton