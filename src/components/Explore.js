import React from "react";
import Image from "next/image";

const Explore = () => {
  const topics = [
    {
      image: "/images/img3.png",
      title: "Parenting & Relationships",
    },
    {
      image: "/images/img10.png",
      title: "Mental Wellbeing",
    },
    {
      image: "/images/img8.png",
      title: "Education & Learning",
    },
    {
      image: "/images/img5.png",
      title: "Digital Parenting",
    },
    {
      image: "/images/img9.png",
      title: "Health & Wellness",
    },
    {
      image: "/images/img6.png",
      title: "Teen Parenting",
    },
  ];

  return (
    <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
      {/* Explore section */}
      <section className="border-t-2 border-(--teal) pt-5 sm:pt-6">
        {/* Heading */}
        <div className="flex justify-between items-center gap-4">
          <h2 className="font-logo text-xl sm:text-2xl lg:text-3xl font-semibold text-(--charcoal)">
            Explore what matters to your family
          </h2>

          <button className="shrink-0 text-(--teal-dark) font-nav text-[11px] sm:text-[13px] font-semibold cursor-pointer hover:underline">
            All topics →
          </button>
        </div>

        {/* Topic grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5 lg:gap-4 mt-5">
          {topics.map((topic) => (
            <div key={topic.title} className="min-w-0 flex flex-col gap-2">
              <Image
                src={topic.image}
                alt={topic.title}
                height={180}
                width={180}
                sizes="(max-width: 640px) 45vw, (max-width: 1024px) 30vw, 16vw"
                className="object-cover w-full aspect-square rounded-lg"
              />

              <p className="font-nav font-semibold text-[12px] sm:text-[13px] text-(--charcoal) leading-5">
                {topic.title}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Explore;
