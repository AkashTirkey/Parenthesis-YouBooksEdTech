import React from "react";
import Image from "next/image";

const Opportunities = () => {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <h2 className="text-lg sm:text-xl text-(--charcoal) font-semibold font-nav">
        Opportunities worth exploring
      </h2>

      <article className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pb-6 mt-4">
        {/* Opportunity 1 */}
        <div className="min-w-0 flex flex-col gap-4 border-b border-(--cream-border-line) pb-6">
          <Image
            src="/images/img7.png"
            alt="Winter and summer camps"
            height={200}
            width={300}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover w-full h-[200px] rounded-lg"
          />

          <div className="flex flex-col items-start gap-2">
            <p className="uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
              Early Years
            </p>

            <h3 className="font-nav text-[15px] font-semibold">
              Winter & Summer Camps
            </h3>

            <p className="text-[14px] text-[#545D59] tracking-normal leading-[23px]">
              Explore programmes by age, location and format.
            </p>

            <p className="font-nav text-[13px]">22 Nov 2026 · 5 min read</p>

            <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
              Read more →
            </button>
          </div>
        </div>

        {/* Opportunity 2 */}
        <div className="min-w-0 flex flex-col gap-4 border-b border-(--cream-border-line) pb-6">
          <Image
            src="/images/img12.png"
            alt="Outdoor learning activities"
            height={200}
            width={300}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover object-center w-full h-[200px] rounded-lg"
          />

          <div className="flex flex-col items-start gap-2">
            <p className="uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
              Primary Years
            </p>

            <h3 className="font-nav text-[15px] font-semibold">
              Encouraging curiosity outdoors
            </h3>

            <p className="text-[14px] text-[#545D59] tracking-normal leading-[23px]">
              Time outside offers new things to question.
            </p>

            <p className="font-nav text-[13px]">20 Nov 2026 · 4 min read</p>

            <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
              Read more →
            </button>
          </div>
        </div>

        {/* Opportunity 3 */}
        <div className="min-w-0 flex flex-col gap-4 border-b border-(--cream-border-line) pb-6">
          <Image
            src="/images/img3.png"
            alt="Preparing children for upcoming changes"
            height={200}
            width={300}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover w-full h-[200px] rounded-lg"
          />

          <div className="flex flex-col items-start gap-2">
            <p className="uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
              Pre-teens
            </p>

            <h3 className="font-nav text-[15px] font-semibold">
              Preparing for changes before they arrive
            </h3>

            <p className="text-[14px] text-[#545D59] tracking-normal leading-[23px]">
              Starting conversations early keeps them easier.
            </p>

            <p className="font-nav text-[13px]">18 Nov 2026 · 6 min read</p>

            <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
              Read more →
            </button>
          </div>
        </div>

        {/* Opportunity 4 */}
        <div className="min-w-0 flex flex-col gap-4 border-b border-(--cream-border-line) pb-6">
          <Image
            src="/images/img8.png"
            alt="Scholarships and educational programmes"
            height={200}
            width={300}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover w-full h-[200px] rounded-lg"
          />

          <div className="flex flex-col items-start gap-2">
            <p className="uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
              Teens
            </p>

            <h3 className="font-nav text-[15px] font-semibold">
              Scholarships & Programmes
            </h3>

            <p className="text-[14px] text-[#545D59] tracking-normal leading-[23px]">
              Discover educational opportunities and support.
            </p>

            <p className="font-nav text-[13px]">15 Nov 2026 · 7 min read</p>

            <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
              Read more →
            </button>
          </div>
        </div>
      </article>
    </section>
  );
};

export default Opportunities;
