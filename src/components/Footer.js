import React from "react";
import Logo from "./common/Logo";

const Footer = () => {
  const footerLinks = [
    "About",
    "Contact",
    "Editorial Policy",
    "Privacy Policy",
    "Disclaimer",
    "Instagram",
  ];

  return (
    <footer className="bg-(--teal) text-white pt-10 sm:pt-14 lg:pt-[72px] px-4 sm:px-8 lg:px-[80px] pb-8 lg:pb-[48px] flex flex-col gap-8 lg:gap-10">
      <div className="flex flex-col lg:flex-row lg:justify-between gap-6 border-b border-(--teal-light) pb-6">
        <div className="flex items-center gap-2">
          <Logo height={23} width={23} />
          <h1 className="text-lg font-logo">Parenthesis</h1>
        </div>

        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:gap-6 gap-x-6 gap-y-4 list-none cursor-pointer font-nav text-xs sm:text-sm tracking-widest">
          {footerLinks.map((link) => (
            <li key={link} className="hover:underline">
              {link}
            </li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between gap-4">
        <h1 className="text-base sm:text-xl font-logo">© 2026 Parenthesis</h1>
        <button className="font-semibold text-xs sm:text-sm border px-3 sm:px-4 py-2 cursor-pointer rounded-md bg-white text-(--teal-dark) hover:bg-(--cream-line) transition-colors">
          Unsubscribe
        </button>
      </div>
    </footer>
  );
};

export default Footer;
