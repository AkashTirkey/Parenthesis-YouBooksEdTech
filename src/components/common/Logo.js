import React from "react";
import Image from "next/image";

const Logo = () => {
  return (
    <Image
      src={`/images/logo1.png`}
      alt="Parenthesis Logo"
      width={38}
      height={38}
      className="object-contain h-[38px] w-[38px] lg:h-[50px] lg:w-[50px]"
    />
  );
};

export default Logo;
