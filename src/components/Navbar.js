import React from "react";
import Image from "next/image";
import Logo from "./common/Logo";

const Navbar = () => {
  return (
    <div className="bg-white shadow-md  border-b border-(--cream-border-line) sticky top-0 z-50">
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

        <div>
          <button className="font-semibold text-[14px] border px-4 py-2 cursor-pointer rounded-md text-[white] bg-(--teal-dark) hover:text-white transition-colors ">
            Subscribe
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
