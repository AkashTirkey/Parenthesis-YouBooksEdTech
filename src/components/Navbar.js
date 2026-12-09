"use client";
import React, { useState } from "react";
import Image from "next/image";
import Logo from "./common/Logo";

const Navbar = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navLinks = [
    "Home",
    "Discover Opportunities",
    "Learning Resources",
    "Education Explained",
    "Guides for Parents",
    "About",
  ];
  return (
    <header className=" w-full bg-white shadow-md  border-b border-(--cream-border-line) sticky top-0 z-50 bg-white/80 backdrop-blur-md">
      <nav className="flex items-center justify-between py-2 max-w-7xl mx-auto ">
        <div className="flex items-center">
          <Logo />
          <h1 className="text-lg font-logo text-(--teal-dark) font-semibold">
            Parenthesis
          </h1>
        </div>
        {/* navigation links */}
        <div className="flex gap-6 list-none cursor-pointer font-nav text-sm ">
          {navLinks.map((link) => (
            <li key={link} className="shrink-0 hover:underline">
              {link}
            </li>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {/* Search input and icon */}
          <div className="flex items-center">
            <div
              className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isSearchOpen ? "w-56 opacity-100" : "w-0 opacity-0"
              }`}
            >
              <input
                type="text"
                placeholder="Search..."
                className="w-full border-b border-(--cream-border-line) bg-transparent px-2 py-2 text-sm outline-none"
              />
            </div>

            <button
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className="cursor-pointer p-2"
              aria-label={isSearchOpen ? "Close search" : "Open search"}
            >
              {isSearchOpen ? (
                <span className="text-lg">✕</span>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  fill="currentColor"
                  viewBox="0 0 16 16"
                >
                  <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
                </svg>
              )}
            </button>
          </div>

          {/* Subscribe button */}
          <button className="font-semibold text-[14px] border px-4 py-2 cursor-pointer rounded-md text-white bg-(--teal-dark) hover:text-white transition-colors">
            Subscribe
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
