import React from "react";

const Shimmer = () => {
  // Create an array to render multiple shimmer cards
  const shimmerArray = Array.from({ length: 8 });

  return (
    <div className="flex flex-wrap justify-center gap-5 p-5">
      {shimmerArray.map((_, index) => (
        <div
          key={index}
          className="w-[200px] h-[383px] border border-gray-300 bg-gray-200 rounded-[6px] overflow-hidden animate-pulse"
        >
          {/* Image Placeholder */}
          <div className="w-full h-48 bg-gray-300" />

          {/* Text Placeholder */}
          <div className="flex flex-col justify-evenly p-2 space-y-2">
            <div className="h-4 bg-gray-300 rounded w-3/4"></div>
            <div className="h-3 bg-gray-300 rounded w-full"></div>
            <div className="h-3 bg-gray-300 rounded w-1/2"></div>
            <div className="h-3 bg-gray-300 rounded w-2/3"></div>
            <div className="h-3 bg-gray-300 rounded w-1/2"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Shimmer;
