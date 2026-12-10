"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TrendingTop from "@/components/TrendingTop";
import Image from "next/image";
import Link from "next/link";

const Page = () => {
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

  const relatedArticles = [
    {
      image: "/images/img7.png",
      alt: "Winter and summer camps",
      category: "Early Years",
      title: "Winter & Summer Camps",
      description: "Explore programmes by age, location and format.",
      date: "22 Nov 2026 · 5 min read",
    },
    {
      image: "/images/img12.png",
      alt: "Outdoor learning activities",
      category: "Primary Years",
      title: "Encouraging curiosity outdoors",
      description: "Time outside offers new things to question.",
      date: "20 Nov 2026 · 4 min read",
    },
    {
      image: "/images/img3.png",
      alt: "Preparing children for upcoming changes",
      category: "Pre-teens",
      title: "Preparing for changes before they arrive",
      description: "Starting conversations early keeps them easier.",
      date: "18 Nov 2026 · 6 min read",
    },
    {
      image: "/images/img8.png",
      alt: "Scholarships and educational programmes",
      category: "Teens",
      title: "Scholarships & Programmes",
      description: "Discover educational opportunities and support.",
      date: "15 Nov 2026 · 7 min read",
    },
  ];

  return (
    <div className="w-full overflow-x-hidden">
      <Navbar />
      <TrendingTop />

      {/* Blog Details */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10 flex flex-col lg:flex-row items-start gap-8 lg:gap-10">
        {/* Main Blog Content */}
        <div className="w-full min-w-0 flex-1">
          {/* Category */}
          <p className="uppercase text-xs sm:text-sm text-(--orange-dark) font-semibold tracking-widest mt-4">
            Parenting & Relationships
          </p>

          {/* Blog Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl leading-tight font-logo font-semibold mt-2">
            How to listen so your child keeps talking
          </h1>

          {/* Description */}
          <p className="text-base sm:text-lg lg:text-xl my-4 max-w-3xl text-[#545D59] tracking-normal leading-relaxed font-logo">
            The way we respond to small stories can shape whether children bring
            us the big ones. A closer look at listening with patience and
            curiosity.
          </p>

          {/* Author and Share */}
          <section className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 my-4 border-y-2 border-(--cream-border-line) py-4">
            {/* Author */}
            <div className="flex items-center gap-3">
              <div className="h-[45px] w-[45px] shrink-0 rounded-full bg-(--teal-light) flex items-center justify-center font-nav text-(--teal) font-semibold">
                AT
              </div>

              <div>
                <h2 className="text-[12px] sm:text-[13px] font-nav tracking-widest text-(--charcoal) font-semibold uppercase">
                  By- Akash Tirkey
                </h2>

                <p className="font-logo text-(--grey) text-xs sm:text-sm">
                  30 Nov 2026 · 8 min read
                </p>
              </div>
            </div>

            {/* Share */}
            <div className="flex flex-wrap items-center gap-2">
              <p className="uppercase font-nav text-[12px] text-(--grey)">
                Share
              </p>

              <button className="border border-(--cream-border-line) cursor-pointer hover:text-(--orange-dark) bg-white text-[11px] sm:text-[12px] py-2 px-3 sm:px-4 font-nav rounded-md">
                Copy link
              </button>

              <button className="border border-(--cream-border-line) cursor-pointer hover:text-(--orange-dark) bg-white text-[11px] sm:text-[12px] py-2 px-3 sm:px-4 font-nav rounded-md">
                WhatsApp
              </button>

              <button className="border border-(--cream-border-line) cursor-pointer hover:text-(--orange-dark) bg-white text-[11px] sm:text-[12px] py-2 px-3 sm:px-4 font-nav rounded-md">
                Email
              </button>
            </div>
          </section>

          {/* Featured Image */}
          <Image
            src="/images/img2.png"
            alt="Featured Image 1"
            height={400}
            width={800}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 800px"
            className="object-cover rounded-lg shadow-lg w-full h-[220px] sm:h-[320px] lg:h-[400px]"
          />

          <small className="text-(--grey) block mt-2 text-xs sm:text-sm">
            Unhurried moments often make it easier for children to speak.
          </small>

          {/* Introduction */}
          <p className="text-sm sm:text-base text-(--charcoal) font-nav font-medium w-full leading-7 sm:leading-8 tracking-normal my-3">
            A child talking about a game, a friend or a small worry may not seem
            to be asking for much. Yet these ordinary moments are where children
            learn what happens when they share something with us.
          </p>

          <p className="text-sm sm:text-base text-(--charcoal) font-nav font-medium w-full leading-7 sm:leading-8 tracking-normal my-3">
            Listening well does not require a perfect response. It often begins
            with slowing down, giving attention and letting the child finish
            before we explain, correct or solve.
          </p>

          {/* Section 1 */}
          <h2 className="font-logo font-bold text-2xl sm:text-3xl my-4 tracking-normal">
            Start with attention, not answers
          </h2>

          <p className="text-sm sm:text-base text-(--charcoal) font-nav font-medium w-full leading-7 sm:leading-8 tracking-normal my-3">
            When it is possible, pause what you are doing. Turn towards your
            child and let them know you are listening. If the timing is
            difficult, say so kindly and agree on a moment to come back to it.
          </p>

          <p className="text-sm sm:text-base text-(--charcoal) font-nav font-medium w-full leading-7 sm:leading-8 tracking-normal my-3">
            Short responses such as “I see” or “What happened next?” can keep
            the conversation open without steering it too quickly.
          </p>

          {/* Section 2 */}
          <h2 className="font-logo font-bold text-2xl sm:text-3xl my-4 tracking-normal">
            Reflect what you hear
          </h2>

          <p className="text-sm sm:text-base text-(--charcoal) font-nav font-medium w-full leading-7 sm:leading-8 tracking-normal my-3">
            Putting a child’s message into simple words shows that you are
            trying to understand. You might say, “It sounds like lunch felt
            lonely today.” If you have it wrong, your child has a chance to
            correct you.
          </p>

          {/* Second Image */}
          <Image
            src="/images/img3.png"
            alt="Walking side by side"
            height={400}
            width={800}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 90vw, 800px"
            className="object-cover object-center rounded-lg shadow-lg w-full h-[220px] sm:h-[320px] lg:h-[400px] mt-4"
          />

          <small className="leading-normal text-(--grey) block mt-2 text-xs sm:text-sm">
            Walking side by side can feel less intense than talking face to
            face.
          </small>

          {/* Section 3 */}
          <h2 className="font-logo font-bold text-2xl sm:text-3xl my-4 tracking-normal">
            Make space beyond the big talks
          </h2>

          <p className="text-sm sm:text-base text-(--charcoal) font-nav font-medium w-full leading-7 sm:leading-8 tracking-normal my-3">
            Some children speak more easily while walking, drawing or helping
            with a task. Regular, low-pressure time together gives conversations
            somewhere to begin.
          </p>

          <p className="text-sm sm:text-base text-(--charcoal) font-nav font-medium w-full leading-7 sm:leading-8 tracking-normal my-3">
            Notice when your child tends to open up. It may be at bedtime, on
            the way home or while you are both busy with something small.
          </p>

          {/* Advertisement */}
          <div className="w-full min-h-[150px] sm:min-h-[200px] lg:min-h-[250px] my-6 flex items-center justify-center border border-dashed border-(--charcoal)">
            <span className="font-nav text-sm text-(--grey)">
              Advertisement
            </span>
          </div>

          {/* Section 4 */}
          <h2 className="font-logo font-bold text-2xl sm:text-3xl my-4 tracking-normal">
            When you need to set a limit
          </h2>

          <p className="text-sm sm:text-base text-(--charcoal) font-nav font-medium w-full leading-7 sm:leading-8 tracking-normal my-3">
            Listening is not the same as agreeing. You can acknowledge how your
            child feels and still be clear about what needs to happen.
          </p>

          <p className="text-sm sm:text-base text-(--charcoal) font-nav font-medium w-full leading-7 sm:leading-8 tracking-normal my-3">
            If a worry keeps returning or affects daily life, consider speaking
            with a qualified professional who can understand your family’s
            situation.
          </p>

          {/* Topics */}
          <div className="mt-6">
            <p className="text-xs sm:text-sm font-nav text-(--grey) leading-6">
              Topics: Communication · Emotions · Family relationships
            </p>
          </div>

          {/* Bottom Share */}
          <section className="flex flex-wrap items-center gap-2 border-t border-(--cream-border-line) mt-5 pt-4">
            <p className="uppercase font-nav text-[12px] text-(--grey)">
              Share
            </p>

            <button className="border border-(--cream-border-line) cursor-pointer hover:text-(--orange-dark) bg-white text-[11px] sm:text-[12px] py-2 px-3 sm:px-4 font-nav rounded-md">
              Copy link
            </button>

            <button className="border border-(--cream-border-line) cursor-pointer hover:text-(--orange-dark) bg-white text-[11px] sm:text-[12px] py-2 px-3 sm:px-4 font-nav rounded-md">
              WhatsApp
            </button>

            <button className="border border-(--cream-border-line) cursor-pointer hover:text-(--orange-dark) bg-white text-[11px] sm:text-[12px] py-2 px-3 sm:px-4 font-nav rounded-md">
              Email
            </button>
          </section>
        </div>

        {/* Right Sidebar */}
        <aside className="w-full min-w-0 lg:w-[300px] lg:shrink-0 flex flex-col gap-8 lg:gap-10">
          {/* Advertisement */}
          <div className="w-full min-h-[150px] sm:min-h-[200px] lg:min-h-[250px] flex items-center justify-center border border-dashed border-(--charcoal)">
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

                {/* Article Text */}
                <div className="min-w-0 flex flex-col gap-1">
                  <h3 className="font-logo text-base sm:text-lg text-(--charcoal) break-words">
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

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-3 mt-3">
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

          {/* Advertisement */}
          <div className="w-full min-h-[150px] sm:min-h-[200px] lg:min-h-[250px] flex items-center justify-center border border-dashed border-(--charcoal)">
            <span className="font-nav text-sm text-(--grey)">
              Advertisement
            </span>
          </div>
        </aside>
      </section>

      {/* Related Articles */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-t-2 border-(--teal-dark)">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg sm:text-xl text-(--charcoal) font-semibold font-nav">
            Related articles
          </h2>

          <button className="shrink-0 text-[12px] font-nav text-(--teal) font-semibold cursor-pointer hover:underline">
            View all →
          </button>
        </div>

        <article className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 pb-6 mt-4">
          {relatedArticles.map((article) => (
            <div
              key={article.title}
              className="min-w-0 flex flex-col gap-4 border-b border-(--cream-border-line) pb-6"
            >
              <Image
                src={article.image}
                alt={article.alt}
                height={200}
                width={300}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                className="object-cover w-full h-[200px] sm:h-[220px] rounded-lg"
              />

              <div className="flex flex-col items-start">
                <p className="uppercase text-[13px] sm:text-[14px] text-(--orange-dark) font-semibold tracking-widest">
                  {article.category}
                </p>

                <h3 className="font-nav text-[13px] font-semibold mt-1">
                  {article.title}
                </h3>

                <p className="text-[13px] text-[#545D59] tracking-normal leading-[23px] mt-1">
                  {article.description}
                </p>

                <p className="font-nav text-[12px] mt-2">{article.date}</p>

                <Link
                  href="/blog/details"
                  className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline mt-2"
                >
                  Read more →
                </Link>
              </div>
            </div>
          ))}
        </article>
      </section>

      <Footer />
    </div>
  );
};

export default Page;
