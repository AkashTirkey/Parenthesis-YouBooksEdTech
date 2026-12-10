import React from "react";
import Image from "next/image";

const About = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12 flex flex-col md:flex-row md:items-center justify-between gap-6 border-t-2 border-(--teal-dark)">
      {/* Image */}
      <div className="w-full md:w-[280px] shrink-0">
        <Image
          src="/images/img3.png"
          alt="Photo"
          height={220}
          width={280}
          className="w-full h-[200px] md:h-[220px] object-cover object-center rounded-md"
        />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 md:gap-4 py-2">
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-lg font-logo">
          More clarity for parents. More possibilities for children.
        </h1>

        <p className="text-base md:text-lg lg:text-xl font-nav text-(--grey)">
          Parenthesis brings useful education information and opportunities
          together, so families can explore with confidence.
        </p>

        <button className="w-full sm:w-fit text-(--teal-dark) border border-(--teal) rounded-md px-4 py-2 md:px-5 md:py-2 font-nav text-[13px] font-semibold cursor-pointer no-underline sm:underline sm:border-0 underline-offset-2 hover:bg-(--teal-dark) hover:text-white transition-colors">
          About Parenthesis →
        </button>
      </div>
    </section>
  );
};

export default About;
