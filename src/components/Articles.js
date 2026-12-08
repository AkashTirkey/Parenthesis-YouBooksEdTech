import React from "react";
import Image from "next/image";

const Articles = () => {
  return (
    <section className="max-w-7xl mx-auto py-12 flex justify-between items-start gap-6">
      {/* Left Content */}
      <div className="max-w-[840px]  flex flex-col flex-grow">
        <div className="flex justify-between items-center gap-4 border-t-2 border-(--teal-dark) pt-2">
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
              <p className="flex flex-col uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
                Digital Parenting
              </p>
              <h1 className="flex-nav text-[15px] font-semibold">
                Talking about screens without a daily battle
              </h1>
              <p className="text-[14px]  max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                How shared rules and calm conversations can ease everyday
                friction.
              </p>
              <p className="font-nav text-[13px]">30 Nov 2026 · 5 min read</p>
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
              <p className="flex flex-col uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
                Health & Wellness
              </p>
              <h1 className="flex-nav text-[15px] font-semibold">
                What Children learn by helping in the kitchen
              </h1>
              <p className="text-[14px]  max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                Small jobs at mealtimes can invite curiousity about food.
              </p>
              <p className="font-nav text-[13px]">29 Nov 2026 · 4 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase  font-semibold cursor-pointer  hover:underline">
                Read more →
              </button>
            </div>
          </div>

          {/* Advertisement */}
          <div className="flex flex-1 items-center gap-4  border-b border-(--cream-border-line) pb-6">
            <Image
              src=""
              alt="Advertisement will come here"
              height={150}
              width={150}
              className="object-cover shrink-0 h-[150px] w-[150px]  lg:h-[150px] lg:w-[150px] rounded-lg border border-dashed border-(--grey)"
            />

            <div className=" flex-1 flex-col gap-2">
              <p className="flex flex-col uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
                Sponsored
              </p>
              <h1 className="flex-nav text-[15px] font-semibold">
                Sponsored headline comes here
              </h1>
              <p className="text-[14px]  max-w-3xl text-[#545D59] tracking-normal leading-[23px]"></p>
              <p className="font-nav text-[13px]"></p>
              <button className="text-(--teal-dark) font-nav text-[13px] uppercase  font-semibold cursor-pointer  hover:underline">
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
              <p className="flex flex-col uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
                Child Development
              </p>
              <h1 className="flex-nav text-[15px] font-semibold">
                Why unhurried play still matters
              </h1>
              <p className="text-[14px]  max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                Open-ended play gives children room to try, fail and try again.
              </p>
              <p className="font-nav text-[13px]">28 Nov 2026 · 4 min read</p>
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
              <p className="flex flex-col uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
                Lifestyle
              </p>
              <h1 className="flex-nav text-[15px] font-semibold">
                Making weekends feel restful for the whole family
              </h1>
              <p className="text-[14px]  max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                Gentle ways to plan less and notice more together.
              </p>
              <p className="font-nav text-[13px]">26 Nov 2026 · 4 min read</p>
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
              <p className="flex flex-col uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
                Parenting
              </p>
              <h1 className="flex-nav text-[15px] font-semibold">
                Building a bedtime routine that lasts
              </h1>
              <p className="text-[14px]  max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                A predictable wind-down can make evenings calmer for everyone.
              </p>
              <p className="font-nav text-[13px]">25 Nov 2026 · 5 min read</p>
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
            className="h-250px w-300px border border-dashed border-(--charcoal)"
          />
        </div>
        {/* Trending articles */}
        <div className="flex flex-col gap-4 border-b-2 border-(--teal-dark) pb-8">
          <h1 className="font-logo font-semibold text-xl text-(--charcoal)">
            Trending now
          </h1>
          <div className="flex items-start gap-4 border-b border-(--cream-line) pb-6">
            {/* Rank */}
            <div className="shrink-0">
              <h1 className="font-logo font-semibold text-(--orange-dark) text-4xl">
                1
              </h1>
            </div>

            {/* Text */}
            <div className="flex flex-col gap-1">
              <h2 className="font-logo text-lg text-(--charcoal)">
                Why a predictable bedtime matters
              </h2>

              <p className="font-nav text-xs text-(--grey)">
                Sleep · 5 min read
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 border-b border-(--cream-line) pb-6">
            {/* Rank */}
            <div className="shrink-0">
              <h1 className="font-logo font-semibold text-(--orange-dark) text-4xl">
                2
              </h1>
            </div>

            {/* Text */}
            <div className="flex flex-col gap-1">
              <h2 className="font-logo text-lg text-(--charcoal)">
                Talking about screens without a daily battle
              </h2>

              <p className="font-nav text-xs text-(--grey)">
                Digital · 5 min read
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 border-b border-(--cream-line) pb-6">
            {/* Rank */}
            <div className="shrink-0">
              <h1 className="font-logo font-semibold text-(--orange-dark) text-4xl">
                3
              </h1>
            </div>

            {/* Text */}
            <div className="flex flex-col gap-1">
              <h2 className="font-logo text-lg text-(--charcoal)">
                Helping a child through exam worry
              </h2>

              <p className="font-nav text-xs text-(--grey)">
                Education · 5 min read
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 border-b border-(--cream-line) pb-6">
            {/* Rank */}
            <div className="shrink-0">
              <h1 className="font-logo font-semibold text-(--orange-dark) text-4xl">
                4
              </h1>
            </div>

            {/* Text */}
            <div className="flex flex-col gap-1">
              <h2 className="font-logo text-lg text-(--charcoal)">
                What to do when feelings overflow
              </h2>

              <p className="font-nav text-xs text-(--grey)">
                Wellbeing · 7 min read
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4 border-b border-(--cream-line) pb-6">
            {/* Rank */}
            <div className="shrink-0">
              <h1 className="font-logo font-semibold text-(--orange-dark) text-4xl">
                5
              </h1>
            </div>

            {/* Text */}
            <div className="flex flex-col gap-1">
              <h2 className="font-logo text-lg text-(--charcoal)">
                Staying close as your child becomes a teen
              </h2>

              <p className="font-nav text-xs text-(--grey)">
                Teens · 7 min read
              </p>
            </div>
          </div>
        </div>

        {/* Popular Topics */}
        <div>
          <h1 className="font-logo text-xl text-(--charcoal) font-semibold">
            Popular topics
          </h1>
          <div className="grid grid-cols-4 md:grid-cols-3 gap-4 mt-2">
            <div className="font-semibold text-[12px] border border-(--cream-line) px-2  py-2 text-center  cursor-pointer rounded-md text-[--charcoal] bg-white  transition-colors ">
              Screen time
            </div>
            <div className="font-semibold text-[12px] border border-(--cream-line) px-2  text-center py-2 cursor-pointer rounded-md text-[--charcoal] bg-white transition-colors ">
              Sleep
            </div>
            <div className="font-semibold text-[12px] border border-(--cream-line) px-2  text-center py-2 cursor-pointer rounded-md text-[--charcoal] bg-white transition-colors ">
              Tantrums
            </div>
            <div className="font-semibold text-[12px] border border-(--cream-line) px-2 text-center  py-2 cursor-pointer rounded-md text-[--charcoal] bg-white transition-colors ">
              Exam stress
            </div>
            <div className="font-semibold text-[12px] border border-(--cream-line) px-2  text-center py-2 cursor-pointer rounded-md text-[--charcoal] bg-white transition-colors ">
              Picky eating
            </div>
            <div className="font-semibold text-[12px] border border-(--cream-line) px-2 text-center  py-2 cursor-pointer rounded-md text-[--charcoal] bg-white transition-colors ">
              Teen talk
            </div>
            <div className="font-semibold text-[12px] border border-(--cream-line) px-2  text-center py-2 cursor-pointer rounded-md text-[--charcoal] bg-white transition-colors ">
              Sibling Fights
            </div>
            <div className="font-semibold text-[12px] border border-(--cream-line) px-2 text-center  py-2 cursor-pointer rounded-md text-[--charcoal] bg-white transition-colors ">
              Reading Habits
            </div>
            <div className="font-semibold text-[12px] border border-(--cream-line) px-2 text-center  py-2 cursor-pointer rounded-md text-[--charcoal] bg-white transition-colors ">
              Self-care
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Articles;
