import React from "react";
import Image from "next/image";

const Articles = () => {
  return (
    <section className="max-w-7xl mx-auto py-12 flex justify-between items-start gap-6">
      {/* Left Content */}
      <div className="max-w-[840px]  flex flex-col flex-grow">
        <div className="flex justify-between items-center gap-4">
          <h1 className="font-semibold font-logo text-2xl text-[--charcoal]">
            Latest Articles
          </h1>
          <button className="text-(--teal-dark) font-nav text-[13px]  font-semibold cursor-pointer  hover:underline">
            View all →
          </button>
        </div>

        {/* Article Section */}
        <article className="flex flex-col  gap-4  pb-6 mt-2">
          <div className="flex flex-1 items-center gap-4  border-b border-(--cream-border-line) pb-6">
            <Image
              src="/images/img5.png"
              alt="secondary_stories_img1"
              height={150}
              width={150}
              className="object-cover shrink-0 h-[150px] w-[150px]  lg:h-[150px] lg:w-[150px] rounded-lg"
            />

            <div className=" flex-1 flex-col gap-2">
              <p className="flex flex-col uppercase text-[11px] text-(--orange-dark) font-semibold tracking-widest">
                Digital Parenting
              </p>
              <h1 className="flex-nav text-[14px] font-semibold">
                Talking about screens without a daily battle
              </h1>
              <p className="text-[12px]  max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                How shared rules and calm conversations can ease everyday
                friction.
              </p>
              <p className="font-nav text-[11px]">30 Nov 2026 · 5 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase  font-semibold cursor-pointer  hover:underline">
                Read more →
              </button>
            </div>
          </div>
          <div className="flex flex-1 items-center gap-4  border-b border-(--cream-border-line) pb-6">
            <Image
              src="/images/img9.png"
              alt="secondary_stories_img1"
              height={150}
              width={150}
              className="object-cover shrink-0 h-[150px] w-[150px]  lg:h-[150px] lg:w-[150px] rounded-lg"
            />

            <div className=" flex-1 flex-col gap-2">
              <p className="flex flex-col uppercase text-[11px] text-(--orange-dark) font-semibold tracking-widest">
                Health & Wellness
              </p>
              <h1 className="flex-nav text-[14px] font-semibold">
                What Children learn by helping in the kitchen
              </h1>
              <p className="text-[12px]  max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                Small jobs at mealtimes can invite curiousity about food.
              </p>
              <p className="font-nav text-[11px]">29 Nov 2026 · 4 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase  font-semibold cursor-pointer  hover:underline">
                Read more →
              </button>
            </div>
          </div>

          {/* Advertisement */}
          <div className="flex flex-1 items-center gap-4  border-b border-(--cream-border-line) pb-6">
            <Image
              src=""
              alt="Advertisement will come her"
              height={150}
              width={150}
              className="object-cover shrink-0 h-[150px] w-[150px]  lg:h-[150px] lg:w-[150px] rounded-lg"
            />

            <div className=" flex-1 flex-col gap-2">
              <p className="flex flex-col uppercase text-[11px] text-(--orange-dark) font-semibold tracking-widest">
                Sponsored
              </p>
              <h1 className="flex-nav text-[14px] font-semibold">
                Sponsored headline comes here
              </h1>
              <p className="text-[12px]  max-w-3xl text-[#545D59] tracking-normal leading-[23px]"></p>
              <p className="font-nav text-[11px]"></p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase  font-semibold cursor-pointer  hover:underline">
                {/* Read more → */}
              </button>
            </div>
          </div>
          <div className="flex flex-1 items-center gap-4  border-b border-(--cream-border-line) pb-6">
            <Image
              src="/images/img7.png"
              alt="secondary_stories_img1"
              height={150}
              width={150}
              className="object-cover shrink-0 h-[150px] w-[150px]  lg:h-[150px] lg:w-[150px] rounded-lg"
            />

            <div className=" flex-1 flex-col gap-2">
              <p className="flex flex-col uppercase text-[11px] text-(--orange-dark) font-semibold tracking-widest">
                Child Development
              </p>
              <h1 className="flex-nav text-[14px] font-semibold">
                Why unhurried play still matters
              </h1>
              <p className="text-[12px]  max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                Open-ended play gives children room to try, fail and try again.
              </p>
              <p className="font-nav text-[11px]">28 Nov 2026 · 4 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase  font-semibold cursor-pointer  hover:underline">
                Read more →
              </button>
            </div>
          </div>
          <div className="flex flex-1 items-center gap-4  border-b border-(--cream-border-line) pb-6">
            <Image
              src="/images/img12.png"
              alt="secondary_stories_img1"
              height={150}
              width={150}
              className="object-cover shrink-0 h-[150px] w-[150px]  lg:h-[150px] lg:w-[150px] rounded-lg"
            />

            <div className=" flex-1 flex-col gap-2">
              <p className="flex flex-col uppercase text-[11px] text-(--orange-dark) font-semibold tracking-widest">
                Lifestyle
              </p>
              <h1 className="flex-nav text-[14px] font-semibold">
                Making weekends feel restful for the whole family
              </h1>
              <p className="text-[12px]  max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                Gentle ways to plan less and notice more together.
              </p>
              <p className="font-nav text-[11px]">26 Nov 2026 · 4 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase  font-semibold cursor-pointer  hover:underline">
                Read more →
              </button>
            </div>
          </div>
          <div className="flex flex-1 items-center gap-4  border-b border-(--cream-border-line) pb-6">
            <Image
              src="/images/img13.png"
              alt="secondary_stories_img1"
              height={150}
              width={150}
              className="object-cover shrink-0 h-[150px] w-[150px]  lg:h-[150px] lg:w-[150px] rounded-lg"
            />

            <div className=" flex-1 flex-col gap-2">
              <p className="flex flex-col uppercase text-[11px] text-(--orange-dark) font-semibold tracking-widest">
                Parenting
              </p>
              <h1 className="flex-nav text-[14px] font-semibold">
                Building a bedtime routine that lasts
              </h1>
              <p className="text-[12px]  max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                A predictable wind-down can make evenings calmer for everyone.
              </p>
              <p className="font-nav text-[11px]">25 Nov 2026 · 5 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase  font-semibold cursor-pointer  hover:underline">
                Read more →
              </button>
            </div>
          </div>
        </article>
      </div>

      {/* Right Content */}
      <div className="flex flex-1 flex-col justify-between gap-10">
        <div className="flex flex-1 items-center gap-4  border-b-2 border-(--teal-dark) pb-6">
          <Image
            src=""
            alt="Advertisement"
            width={300}
            height={250}
            className="h-250px w-300px border-b border-(--charcoal)"
          />
        </div>
        {/* Trending articles */}
        <div className="flex flex-col gap-4">
          <h1 className="font-logo font-semibold text-xl text-(--charcoal)">
            Trending now
          </h1>
          <div className="flex flex-col gap-4 ">
            <h1 className="font-logo font-semibold text-(--orange-dark) text-2xl">
              1
            </h1>
            <div className="flex-1 items-center gap-2">
              <h1 className="font-nav text-l text-[--charcoal]">
                Why a predictable bedtime matters
              </h1>
              <p className="font-nav text-[--grey] text-[12px]">
                Sleep · 5 min read
              </p>
            </div>
          </div>
          <div></div>
          <div></div>
          <div></div>
          <div></div>
        </div>
      </div>
    </section>
  );
};

export default Articles;
