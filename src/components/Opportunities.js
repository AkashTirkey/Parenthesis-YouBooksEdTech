import React from "react";
import Image from "next/image";

const Opportunities = () => {
  return (
    <section className="max-w-7xl mx-auto py-6">
      <h1 className="text-xl text-[--charcoal] font-semibold font-nav">
        Opportunities worth exploring
      </h1>

      <div>
        <article className="flex gap-4  pb-6 mt-2">
          <div className="flex flex-col flex-1 items-center gap-4  border-b border-(--cream-border-line) pb-6">
            <Image
              src="/images/img7.png"
              alt="secondary_stories_img1"
              height={150}
              width={150}
              className="object-cover shrink-0 w-full   lg:h-[200px] rounded-lg"
            />

            <div className=" flex-1 flex-col gap-2">
              <p className="flex flex-col uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
                Early Years
              </p>
              <h1 className="flex-nav text-[15px] font-semibold">
                Winter & Summer Camps
              </h1>
              <p className="text-[14px]  max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                Explore programmes by age, location and format.
              </p>
              <p className="font-nav text-[13px]">22 Nov 2026 · 5 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase  font-semibold cursor-pointer  hover:underline">
                Read more →
              </button>
            </div>
          </div>
          <div className="flex flex-col flex-1 items-center gap-4  border-b border-(--cream-border-line) pb-6">
            <Image
              src="/images/img12.png"
              alt="secondary_stories_img1"
              height={150}
              width={150}
              className="object-cover object-center shrink-0 w-full   lg:h-[200px] rounded-lg"
            />

            <div className=" flex-1 flex-col gap-2">
              <p className="flex flex-col uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
                Primary Years
              </p>
              <h1 className="flex-nav text-[15px] font-semibold">
                Encouraging curiosity outdoors
              </h1>
              <p className="text-[14px]  max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                Time outside offers new things to question.
              </p>
              <p className="font-nav text-[13px]">20 Nov 2026 · 4 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase  font-semibold cursor-pointer  hover:underline">
                Read more →
              </button>
            </div>
          </div>

          <div className="flex flex-col flex-1 items-center gap-4  border-b border-(--cream-border-line) pb-6">
            <Image
              src="/images/img3.png"
              alt="secondary_stories_img1"
              height={150}
              width={150}
              className="object-cover shrink-0 w-full   lg:h-[200px] rounded-lg"
            />

            <div className=" flex-1 flex-col gap-2">
              <p className="flex flex-col uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
                Pre-teens
              </p>
              <h1 className="flex-nav text-[15px] font-semibold">
                Preparing for changes before they arrive
              </h1>
              <p className="text-[14px]  max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                Starting conversations early keeps them easier.
              </p>
              <p className="font-nav text-[13px]">18 Nov 2026 · 6 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase  font-semibold cursor-pointer  hover:underline">
                Read more →
              </button>
            </div>
          </div>
          <div className="flex flex-col flex-1 items-center gap-4  border-b border-(--cream-border-line) pb-6">
            <Image
              src="/images/img8.png"
              alt="secondary_stories_img1"
              height={150}
              width={150}
              className="object-cover shrink-0 w-full   lg:h-[200px] rounded-lg"
            />

            <div className=" flex-1 flex-col gap-2">
              <p className="flex flex-col uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
                Teens
              </p>
              <h1 className="flex-nav text-[15px] font-semibold">
                Scholarships & Programmes
              </h1>
              <p className="text-[14px]  max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                Discover educational opportunities and support.
              </p>
              <p className="font-nav text-[13px]">15 Nov 2026 · 7 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase  font-semibold cursor-pointer  hover:underline">
                Read more →
              </button>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};

export default Opportunities;
