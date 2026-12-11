import React from "react";

const TrendingTop = () => {
  return (
    <div>
      {/* Trending Topics Bar */}
      <div className="hidden sm:flex items-center gap-3 md:gap-5 lg:gap-6 p-2 list-none text-xs md:text-sm max-w-7xl mx-auto border-b border-(--cream-border-line) pb-4 md:pb-6 mt-4 shadow-md">
        <h2 className="text-(--orange-dark) uppercase text-[10px] md:text-[11px] lg:text-[12px] font-semibold tracking-widest shrink-0">
          Trending
        </h2>

        <li className="font-nav text-[12.5px] lg:text-medium">Screen time</li>
        <li className="font-nav text-[12.5px] lg:text-medium">Exam Stress</li>
        <li className="font-nav text-[12.5px] lg:text-medium">Better Sleep</li>
        <li className="font-nav text-[12.5px] lg:text-medium">Picky Eating</li>
        <li className="font-nav text-[12.5px] lg:text-medium">Big Emotions</li>
        <li className="font-nav text-[12.5px] lg:text-medium">
          Talking to teens
        </li>
        <li className="font-nav text-[12.5px] lg:text-medium">
          Reading at Home
        </li>
      </div>
    </div>
  );
};

export default TrendingTop;
