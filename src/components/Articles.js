import React from "react";
import Image from "next/image";

const Articles = () => {
  const trendingArticles = [
    {
      title: "Why a predictable bedtime matters",
      category: "Sleep",
      readTime: "5 min read",
    },
    {
      title: "Talking about screens without a daily battle",
      category: "Digital",
      readTime: "5 min read",
    },
    {
      title: "Helping a child through exam worry",
      category: "Education",
      readTime: "5 min read",
    },
    {
      title: "What to do when feelings overflow",
      category: "Wellbeing",
      readTime: "7 min read",
    },
    {
      title: "Staying close as your child becomes a teen",
      category: "Teens",
      readTime: "7 min read",
    },
  ];

  const popularTopics = [
    "Screen time",
    "Sleep",
    "Tantrums",
    "Exam stress",
    "Picky eating",
    "Teen talk",
    "Sibling Fights",
    "Reading Habits",
    "Self-care",
  ];

  const articles = [
    {
      image: "/images/img5.png",
      alt: "Digital parenting and screen time",
      category: "Digital Parenting",
      title: "Talking about screens without a daily battle",
      description:
        "How shared rules and calm conversations can ease everyday friction.",
      date: "30 Nov 2026 · 5 min read",
    },
    {
      image: "/images/img9.png",
      alt: "Children helping in the kitchen",
      category: "Health & Wellness",
      title: "What Children learn by helping in the kitchen",
      description: "Small jobs at mealtimes can invite curiosity about food.",
      date: "29 Nov 2026 · 4 min read",
    },
    {
      image: "/images/img7.png",
      alt: "Children enjoying unhurried play",
      category: "Child Development",
      title: "Why unhurried play still matters",
      description:
        "Open-ended play gives children room to try, fail and try again.",
      date: "28 Nov 2026 · 4 min read",
    },
    {
      image: "/images/img12.png",
      alt: "Family enjoying time together",
      category: "Lifestyle",
      title: "Making weekends feel restful for the whole family",
      description: "Gentle ways to plan less and notice more together.",
      date: "26 Nov 2026 · 4 min read",
    },
    {
      image: "/images/img13.png",
      alt: "Family bedtime routine",
      category: "Parenting",
      title: "Building a bedtime routine that lasts",
      description:
        "A predictable wind-down can make evenings calmer for everyone.",
      date: "25 Nov 2026 · 5 min read",
    },
  ];

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,840px)_minmax(0,1fr)] gap-8 lg:gap-6">
        {/* Left Content */}
        <div className="min-w-0 flex flex-col">
          <div className="flex justify-between items-center gap-4 border-t-2 border-(--teal-dark) pt-2">
            <h2 className="font-semibold font-logo text-xl sm:text-2xl text-(--charcoal)">
              Latest Articles
            </h2>

            <button className="shrink-0 text-(--teal-dark) font-nav text-[13px] font-semibold cursor-pointer hover:underline">
              View all →
            </button>
          </div>

          {/* Article Section */}
          <article className="flex flex-col gap-5 pb-6 mt-4">
            {articles.slice(0, 2).map((article) => (
              <div
                key={article.title}
                className="flex items-center gap-3 sm:gap-4 border-b border-(--cream-border-line) pb-5 sm:pb-6"
              >
                <Image
                  src={article.image}
                  alt={article.alt}
                  height={150}
                  width={150}
                  sizes="(max-width: 640px) 110px, 150px"
                  className="object-cover shrink-0 w-[110px] h-[110px] sm:w-[150px] sm:h-[150px] rounded-lg"
                />

                <div className="min-w-0 flex-1 flex flex-col gap-1 sm:gap-2">
                  <p className="uppercase text-[11px] sm:text-[13px] text-(--orange-dark) font-semibold tracking-widest">
                    {article.category}
                  </p>

                  <h3 className="font-nav text-[13px] sm:text-[15px] font-semibold">
                    {article.title}
                  </h3>

                  <p className="text-xs sm:text-[14px] text-[#545D59] tracking-normal leading-5 sm:leading-[23px]">
                    {article.description}
                  </p>

                  <p className="font-nav text-[10px] sm:text-[13px]">
                    {article.date}
                  </p>

                  <button className="self-start text-(--teal-dark) font-nav text-[10px] sm:text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                    Read more →
                  </button>
                </div>
              </div>
            ))}

            {/* Advertisement placeholder */}
            <div className="flex items-center gap-3 sm:gap-4 border-b border-(--cream-border-line) pb-5 sm:pb-6">
              <div className="shrink-0 w-[110px] h-[110px] sm:w-[150px] sm:h-[150px] flex items-center justify-center rounded-lg border border-dashed border-(--grey)">
                <span className="text-[10px] sm:text-xs text-(--grey)">
                  Advertisement
                </span>
              </div>

              <div className="min-w-0 flex-1 flex flex-col gap-2">
                <p className="uppercase text-[11px] sm:text-[13px] text-(--orange-dark) font-semibold tracking-widest">
                  Sponsored
                </p>

                <h3 className="font-nav text-[13px] sm:text-[15px] font-semibold">
                  Sponsored headline comes here
                </h3>
              </div>
            </div>

            {articles.slice(2).map((article) => (
              <div
                key={article.title}
                className="flex items-center gap-3 sm:gap-4 border-b border-(--cream-border-line) pb-5 sm:pb-6"
              >
                <Image
                  src={article.image}
                  alt={article.alt}
                  height={150}
                  width={150}
                  sizes="(max-width: 640px) 110px, 150px"
                  className="object-cover shrink-0 w-[110px] h-[110px] sm:w-[150px] sm:h-[150px] rounded-lg"
                />

                <div className="min-w-0 flex-1 flex flex-col gap-1 sm:gap-2">
                  <p className="uppercase text-[11px] sm:text-[13px] text-(--orange-dark) font-semibold tracking-widest">
                    {article.category}
                  </p>

                  <h3 className="font-nav text-[13px] sm:text-[15px] font-semibold">
                    {article.title}
                  </h3>

                  <p className="text-xs sm:text-[14px] text-[#545D59] tracking-normal leading-5 sm:leading-[23px]">
                    {article.description}
                  </p>

                  <p className="font-nav text-[10px] sm:text-[13px]">
                    {article.date}
                  </p>

                  <button className="self-start text-(--teal-dark) font-nav text-[10px] sm:text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                    Read more →
                  </button>
                </div>
              </div>
            ))}
          </article>
        </div>

        {/* Right Sidebar */}
        <aside className="min-w-0 flex flex-col gap-8 lg:gap-10">
          {/* Advertisement */}
          <div className="w-full min-h-[180px] sm:min-h-[220px] lg:min-h-[250px] flex items-center justify-center border border-dashed border-(--charcoal)">
            <span className="font-nav text-sm text-(--grey)">
              Advertisement
            </span>
          </div>

          {/* Trending Articles */}
          <div className="flex flex-col gap-4 border-b-2 border-(--teal-dark) pb-6 sm:pb-8">
            <h2 className="font-logo font-semibold text-xl text-(--charcoal)">
              Trending now
            </h2>

            {trendingArticles.map((article, index) => (
              <div
                key={article.title}
                className="flex items-start gap-4 border-b border-(--cream-line) pb-5 sm:pb-6"
              >
                {/* Rank */}
                <div className="shrink-0">
                  <span className="font-logo font-semibold text-(--orange-dark) text-3xl sm:text-4xl">
                    {index + 1}
                  </span>
                </div>

                {/* Text */}
                <div className="min-w-0 flex flex-col gap-1">
                  <h3 className="font-logo text-base sm:text-lg text-(--charcoal)">
                    {article.title}
                  </h3>

                  <p className="font-nav text-xs text-(--grey)">
                    {article.category} · {article.readTime}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Popular Topics */}
          <div>
            <h2 className="font-logo text-xl text-(--charcoal) font-semibold">
              Popular topics
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-3">
              {popularTopics.map((topic) => (
                <div
                  key={topic}
                  className="font-semibold text-[11px] sm:text-[12px] border border-(--cream-line) px-2 py-2 text-center cursor-pointer rounded-md text-(--charcoal) bg-white transition-colors hover:bg-(--teal-light)"
                >
                  {topic}
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Articles;
