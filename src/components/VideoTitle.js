import React from "react";

const VideoTitle = ({ title, overview }) => {
  return (
    <div className="w-screen aspect-video absolute text-white px-6 md:px-24 z-10 flex flex-col justify-center">
      <div className="absolute inset-x-0 inset-y-0 bg-gradient-to-r from-black via-black/50 to-transparent -z-10" />
      <div className="absolute inset-x-0 bottom-0 top-1/2 bg-gradient-to-t from-black via-black/40 to-transparent -z-10" />

      <h1 className="text-2xl md:text-5xl lg:text-7xl font-extrabold shadow-lg drop-shadow-2xl max-w-xl lg:max-w-3xl leading-tight">
        {title}
      </h1>
      <p className="hidden md:inline-block mt-4 mb-6 text-sm lg:text-lg w-full md:w-1/2 lg:w-1/3 text-gray-200 drop-shadow-md">
        {overview}
      </p>
      <div className="flex items-center gap-4">
        <button className="flex items-center justify-center gap-2 bg-white text-black py-2 md:py-3 px-6 md:px-8 text-base md:text-xl font-semibold rounded hover:bg-gray-300 transition-all shadow-md">
          <svg className="w-5 h-5 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
          Play
        </button>
        <button className="hidden md:flex items-center justify-center gap-2 bg-gray-500/70 text-white py-2 md:py-3 px-6 md:px-8 text-base md:text-xl font-semibold rounded hover:bg-gray-500/40 transition-all shadow-md">
          <svg
            className="w-5 h-5 md:w-8 md:h-8"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          More Info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;
