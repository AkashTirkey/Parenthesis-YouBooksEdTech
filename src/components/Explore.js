import React from "react";
import Image from "next/image";

const Explore = () => {
  return (
    <div className="max-w-7xl mx-auto py-12">
      {/* Explore section */}
      <section className="border-t-2 border-(--teal) pt-6">
        <div className="flex justify-between items-center gap-4">
          <h1 className="font-logo text-3xl font-semibold text-(--charcoal)">
            Explore what matters to your family
          </h1>
          <button className="text-(--teal-dark) font-nav text-[13px]  font-semibold cursor-pointer  hover:underline">
            All topics →
          </button>
        </div>

        {/* images */}

        <div className="flex flex-1 items-center justify-between gap-4 mt-4">
          <div className="w-[150px] lg-w-[150px]">
            <Image
              src="/images/img3.png"
              alt="explore_img1"
              height={180}
              width={180}
              className="object-cover shrink-0 h-[150px] w-[150px]  lg:h-[120px] lg:w-[150px] rounded-lg"
            />
            <p className="font-nav font-semibold text-[12px] text-[--charcoal] leading-6  w-full">
              Parenting & Relationships
            </p>
          </div>
          <div className="w-[150px] lg-w-[150px]">
            <Image
              src="/images/img10.png"
              alt="explore_img1"
              height={180}
              width={180}
              className="object-cover shrink-0 h-[150px] w-[150px]  lg:h-[120px] lg:w-[150px] rounded-lg"
            />
            <p className="font-nav font-semibold text-[12px] text-[--charcoal] leading-6  w-full">
              Mental Wellbeing
            </p>
          </div>
          <div className="w-[150px] lg-w-[150px]">
            <Image
              src="/images/img8.png"
              alt="explore_img1"
              height={180}
              width={180}
              className="object-cover shrink-0 h-[150px] w-[150px]  lg:h-[120px] lg:w-[150px] rounded-lg"
            />
            <p className="font-nav font-semibold text-[12px] text-[--charcoal] leading-6  w-full">
              Education & Learning
            </p>
          </div>

          <div className="w-[150px] lg-w-[150px]">
            <Image
              src="/images/img5.png"
              alt="explore_img1"
              height={180}
              width={180}
              className="object-cover shrink-0 h-[150px] w-[150px]  lg:h-[120px] lg:w-[150px] rounded-lg"
            />
            <p className="font-nav font-semibold text-[12px] text-[--charcoal] leading-6  w-full">
              Digital Parenting
            </p>
          </div>

          <div className="w-[150px] lg-w-[150px]">
            <Image
              src="/images/img9.png"
              alt="explore_img1"
              height={180}
              width={180}
              className="object-cover shrink-0 h-[150px] w-[150px]  lg:h-[120px] lg:w-[150px] rounded"
            />
            <p className="font-nav font-semibold text-[12px] text-[--charcoal] leading-6  w-full">
              Health & Wellness
            </p>
          </div>
          <div className="w-[150px] lg-w-[150px]">
            <Image
              src="/images/img6.png"
              alt="explore_img1"
              height={180}
              width={180}
              className="object-cover shrink-0 h-[150px] w-[150px]  lg:h-[120px] lg:w-[150px] rounded-lg"
            />
            <p className="font-nav font-semibold text-[12px] text-[--charcoal] leading-6  w-full">
              Teen Parenting
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Explore;
