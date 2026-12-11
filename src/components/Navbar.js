"use client";

import React, { useState, useRef } from "react";
import Logo from "./common/Logo";
import Link from "next/link";

const Navbar = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const navRef = useRef(null);

  const navLinks = [
    "Home",
    "Discover Opportunities",
    "Learning Resources",
    "Education Explained",
    "Guides for Parents",
    "About",
  ];

  const scrollNav = (direction) => {
    if (!navRef.current) return;

    navRef.current.scrollBy({
      left: direction === "next" ? 200 : -200,
      behavior: "smooth",
    });
  };

  return (
    <header className="w-full bg-white/80 shadow-md border-b border-(--cream-border-line) sticky top-0 z-50 backdrop-blur-md">
      <nav className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* First Row */}
        <div className="flex items-center justify-between gap-4 py-3">
          {/* Logo */}
          <div className="flex items-center shrink-0">
            <Logo />
            <h1 className="text-lg font-logo text-(--teal-dark) font-semibold">
              Parenthesis
            </h1>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navLinks.map((link) => (
              <Link
                key={link}
                href="/"
                className="shrink-0 font-nav text-sm text-(--charcoal) hover:text-(--teal-dark) hover:underline active:text-(--orange-dark)"
              >
                {link}
              </Link>
            ))}
          </div>

          {/* Search and Subscribe */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Search */}
            <div className="flex items-center">
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  isSearchOpen ? "w-32 sm:w-56 opacity-100" : "w-0 opacity-0"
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
                className="cursor-pointer p-2 shrink-0"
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

            {/* Subscribe */}
            <button className="font-semibold text-xs sm:text-sm border px-3 sm:px-4 py-2 cursor-pointer rounded-md text-white bg-(--teal-dark) hover:bg-(--teal) transition-colors">
              Subscribe
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Navigation Carousel */}
        <div className="relative border-t border-(--cream-border-line) lg:hidden">
          {/* Previous button */}
          <button
            onClick={() => scrollNav("prev")}
            aria-label="Previous navigation links"
            className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 rounded-full shadow-sm p-1"
          >
            <span>‹</span>
          </button>

          {/* Navigation links */}
          <div
            ref={navRef}
            className="flex items-center gap-6 overflow-x-auto whitespace-nowrap scroll-smooth scrollbar-hide py-3 sm:px-8"
          >
            {navLinks.map((link) => (
              <Link
                key={link}
                href="/"
                className="shrink-0 font-nav text-xs sm:text-sm text-(--charcoal) hover:text-(--teal-dark) hover:underline cursor-pointer"
              >
                {link}
              </Link>
            ))}
          </div>

          {/* Next button */}
          <button
            onClick={() => scrollNav("next")}
            aria-label="Next navigation links"
            className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white/90 rounded-full shadow-sm p-1"
          >
            <span>›</span>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
