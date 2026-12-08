import React from "react";
import Image from "next/image";
import Logo from "./common/Logo";

const Navbar = () => {
  return (
    <div className="bg-white shadow-md  border-b border-(--cream-border-line) sticky top-0 z-50 bg-white/80 backdrop-blur-md">
      <nav className="flex items-center justify-between py-2 max-w-7xl mx-auto ">
        <div className="flex items-center">
          <Logo />
          <h1 className="text-lg font-logo text-(--teal-dark) font-[600]">
            Parenthesis
          </h1>
        </div>

        <div className="flex gap-6 list-none cursor-pointer font-nav text-sm ">
          <li className="hover:underline ">Home</li>
          <li className="hover:underline">Discover Opportunites</li>
          <li className="hover:underline">Learning Resources</li>
          <li className="hover:underline">Education Explained</li>
          <li className="hover:underline">Guides for Parents</li>
          <li className="hover:underline">About</li>
        </div>

        <div className="flex items-center gap-2">
          <button className="cursor-pointer p-2">
            <svg
              xmlns="http://w3.org"
              width="18"
              height="18"
              fill="currentColor"
              viewBox="0 0 16 16"
            >
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
            </svg>
          </button>
          <button className="font-semibold text-[14px] border px-4 py-2 cursor-pointer rounded-md text-[white] bg-(--teal-dark) hover:text-white transition-colors ">
            Subscribe
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
