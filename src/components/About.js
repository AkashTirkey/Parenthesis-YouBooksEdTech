import React from "react";
import Image from "next/image";

const About = () => {
  return (
    <section className="max-w-7xl mx-auto py-12 flex justify-between  gap-6 border-t-2 border-(--teal-dark)">
      <div className="flex">
        <Image
          src="/images/img3.png/"
          alt="Photo"
          height={100}
          width={180}
          className=" w-full object-cover object-top lg:h-[220px] w-[280px] md:h-[80px] w-[80px]"
        />
      </div>

      <div className=" flex flex-1 flex-col gap-4 py-2 ">
        <h1 className="lg:text-4xl md:text-2xl sm:text-medium font-semibold font-logo">
          More clarity for parents. More possibilities for children.
        </h1>
        <p className="lg:text-xl md:text-medium font-nav text-(--grey)">
          Parenthesis brings useful education information and opportunities
          together, so families can explore with confidence.
        </p>

        <button className="text-(--teal-dark) font-nav text-[13px]  text-left font-semibold cursor-pointer underline">
          About Parenthesis →
        </button>
      </div>
    </section>
  );
};

export default About;
