import React from "react";
import Logo from "./common/Logo";

const Footer = () => {
  return (
    <div className="bg-(--teal) text-white pt-[72px] px-[80px] pb-[48px] flex flex-col justify-between gap-10 ">
      <div className=" flex justify-between gap-2 border-b border-(--teal-light) pb-6">
        <div className="flex items-center gap-2">
          <Logo height={23} width={23} />
          <h1 className="text-lg font-logo ">Parenthesis</h1>
        </div>

        <div className="flex gap-6 list-none cursor-pointer font-nav text-sm tracking-widest ">
          <li>About</li>
          <li>Contact</li>
          <li>Editorial Policy</li>
          <li>Privacy Policy</li>
          <li>Disclaimer</li>
          <li>Instagram</li>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <h1 className="text-xl font-logo">© 2026 Parenthesis</h1>
      </div>
    </div>
  );
};

export default Footer;
