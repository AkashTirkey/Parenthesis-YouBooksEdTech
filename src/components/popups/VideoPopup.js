"use client";

import React, { useState } from "react";

const VideoPopup = () => {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/70 p-4">
      <div className="relative w-full max-w-3xl bg-white lg:py-4 lg:px-4 rounded-2xl overflow-hidden">
        <div>
          <h1 className="text-(--grey) font-nav sm:text-lg font-medium flex items-center justify-center">
            Advertisement
          </h1>
        </div>
        {/* Close Button */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-3 right-3 z-10 text-white bg-black/60 rounded-full w-7 h-7 flex items-center justify-center cursor-pointer"
          aria-label="Close advertisement"
        >
          ✕
        </button>

        {/* Video */}
        <video
          src="/videos/videoAd.mp4"
          autoPlay
          playsInline
          onEnded={() => setIsOpen(false)}
          className="w-full max-h-[80vh] object-contain mb-2"
        />
      </div>
    </div>
  );
};

export default VideoPopup;
