// import Image from "next/image"

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Explore from "@/components/Explore";
import Articles from "@/components/Articles";
import Image from "next/image";

export default function Home() {
  return (
    <main className="">
      <Navbar />

      {/* Trending Topics Bar */}
      <div className="flex items-center gap-6 p-2 list-none text-sm font-nav max-w-7xl mx-auto  border-b border-(--cream-border-line) pb-6 mt-4 shadow-md">
        <h2 className="text-(--orange-dark) uppercase  text-[12px] font-semibold tracking-widest ">
          Trending
        </h2>
        <li>Screen time</li>
        <li>Exam Stress</li>
        <li>Better Sleep</li>
        <li>Picky Eating</li>
        <li>Big Emotions</li>
        <li>Talking to teens</li>
        <li>Reading at Home</li>
      </div>

      {/* featured Section */}
      <section className="max-w-7xl mx-auto py-12 flex justify-between items-start gap-6">
        <div>
          <Image
            src="/images/img2.png"
            alt="Featured Image 1"
            height={400}
            width={800}
            className="object-cover rounded-lg shadow-lg h-full w-full  lg:h-[400px] lg:w-[800px]"
          />

          <p className="uppercase text-sm text-(--orange-dark) font-semibold tracking-widest mt-4">
            Parenting & Relationships
          </p>
          <h1 className="text-4xl font-logo font-semibold mt-2">
            How to listen so your child keeps talking
          </h1>
          <p className="text-[15px] mt-4 max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
            The way we respond to small stories can shape whether children bring
            us the big ones. A closer look at listening with patience and
            curiosity.
          </p>
          <button className="text-(--teal-dark) font-nav text-[11px] uppercase  font-semibold cursor-pointer  hover:underline">
            Read more →
          </button>
        </div>

        {/*Right Content*/}
        <div className="flex flex-1 flex-col justify-between gap-10">
          <div className="flex flex-1 items-center gap-4  border-b border-(--cream-border-line) pb-6">
            <Image
              src="/images/img10.png"
              alt="secondary_stories_img1"
              height={150}
              width={150}
              className="object-cover shrink-0 h-[150px] w-[150px]  lg:h-[150px] lg:w-[150px] rounded-lg"
            />

            <div className=" flex-1 flex-col gap-2">
              <p className="flex flex-col uppercase text-[11px] text-(--orange-dark) font-semibold tracking-widest">
                Mental WellBeing
              </p>
              <h1 className="flex-nav text-[14px] font-semibold">
                Helping a child through a big feeling
              </h1>
              <p className="text-[12px]  max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                Ways to stay alongside your child without taking over.
              </p>
              <p className="font-nav text-[11px]">29 Nov 2026 · 6 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase  font-semibold cursor-pointer  hover:underline">
                Read more →
              </button>
            </div>
          </div>
          <div className="flex flex-1 items-center gap-4  border-b border-(--cream-border-line) pb-6">
            <Image
              src="/images/img8.png"
              alt="secondary_stories_img2"
              height={180}
              width={180}
              className="object-cover shrink-0 h-[150px] w-[150px]  lg:h-[150px] lg:w-[150px] rounded-lg"
            />
            <div className="flex-1 flex-col gap-2">
              <p className="flex flex-col uppercase text-[11px] text-(--orange-dark) font-semibold tracking-widest">
                Education
              </p>
              <h1 className="flex-nav text-[14px] font-semibold">
                Homework help that builds independence
              </h1>
              <p className="text-[12px]  max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                Staying close as your child becomes a teenager
              </p>
              <p className="font-nav text-[11px]">28 Nov 2026 · 4 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] font-semibold uppercase  cursor-pointer hover:underline">
                Read more →
              </button>
            </div>
          </div>
          <div className="flex flex-1 items-center gap-4 ">
            <Image
              src="/images/img6.png"
              alt="secondary_stories_img3"
              height={180}
              width={180}
              className="object-cover shrink-0 h-[150px] w-[150px]  lg:h-[150px] lg:w-[150px] rounded-lg"
            />
            <div className=" flex-1 flex-col gap-2">
              <p className="flex flex-col gap-4 uppercase text-[11px] text-(--orange-dark) font-semibold tracking-widest">
                Teen Parenting
              </p>
              <h1 className="flex-nav text-[14px] font-semibold">
                Staying close as your child becomes a teenager
              </h1>
              <p className="text-[12px]  max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                Why listening first can matter more than advising.
              </p>
              <p className="font-nav text-[11px]">27 Nov 2026 · 7 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] font-semibold uppercase cursor-pointer  hover:underline">
                Read more →
              </button>
            </div>
          </div>
        </div>
      </section>
      <Explore />
      <Articles />
      <Footer />
    </main>
  );
}
