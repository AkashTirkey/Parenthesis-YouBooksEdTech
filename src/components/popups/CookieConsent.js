"use client";
// import React, { useState } from "react";
import Image from "next/image";

const CookieConsent = ({ showpopup }) => {
  return (
    <>
      <div className="  bg-(--b-cream) rounded-xl  border border-(--b-cream) flex gap-4 flex-col px-6 py-6 items-center justify-center md:h-[300px] w-[300px] inset-0 z-99">
        <div className="rounded-[50%] h-[50px] w-[50px] bg-(--teal-dark) flex items-center justify-center shrink-0">
          <div className="relative">
            <Image
              src="/icon/cookie.png"
              alt="Cookie"
              height={30}
              width={30}
              className="relative"
            />
            <span className="h-[4px] w-[4px] rounded-[50%] bg-(--orange-dark) absolute top-[20%] left-[30%]"></span>
            <span className="h-[4px] w-[4px] rounded-[50%] bg-(--orange-dark) absolute  top-[52%] left-[25%]"></span>
            <span className="h-[4px] w-[4px] rounded-[50%] bg-(--orange-dark) absolute bottom-[25%] right-[28%]"></span>
          </div>
        </div>
        <h1 className="font-medium text-(--charcoal) font-logo text-xl">
          We use cookies
        </h1>

        <p className=" text-(--grey) font-nav text-sm ">
          We use cookies to ensure that we give you the best experience on our
          website.
        </p>

        <button
          className="py-3 px-6 w-full text-white text-sm bg-(--teal-dark) rounded-3xl cursor-pointer shadow-lg hover:bg-(--teal-light)  hover:text-black"
          onClick={handleCookie}
        >
          Accept All cookies
        </button>
        <button
          className="py-2 px-4 w-full text-[--charcoal] text-sm bg-white  border border-(--cream-border-line) rounded-3xl cursor-pointer shadow-lg hover:bg-(--light-grey)"
          onClick={handleCookie}
        >
          Reject
        </button>
      </div>
    </>
  );
};

export default CookieConsent;
