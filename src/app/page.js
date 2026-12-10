// import Image from "next/image"
"use client";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Explore from "@/components/Explore";
import Articles from "@/components/Articles";
import About from "@/components/About";
import Image from "next/image";
import Opportunities from "@/components/Opportunities";

export default function Home() {
  const [activePopup, setActivePopup] = useState(null);

  const [cookieResolved, setCookieResolved] = useState(false);
  const [emailEligible, setEmailEligible] = useState(false);
  const [pushEligible, setPushEligible] = useState(false);

  // Check the user first visit and start the popups
  useEffect(() => {
    const cookieConsent = localStorage.getItem("parenthesis-cookie-consent");

    const emailAlreadySeen =
      localStorage.getItem("parenthesis-email-popup-seen") === "true";

    const pushAlreadySeen =
      localStorage.getItem("parenthesis-push-popup-seen") === "true";

    // Cookie popup: first visit only
    if (cookieConsent) {
      setCookieResolved(true);
    } else {
      setActivePopup("cookie");
    }

    // Email popup- after 60 seconds
    const emailTimer = setTimeout(() => {
      if (!emailAlreadySeen) {
        setEmailEligible(true);
      }
    }, 60000);

    // Push notification popup: after 180 seconds
    const pushTimer = setTimeout(() => {
      if (!pushAlreadySeen) {
        setPushEligible(true);
      }
    }, 180000);

    // Email popup: after 60% scroll
    const handleScroll = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (scrollableHeight > 0) {
        const scrollPercentage = (window.scrollY / scrollableHeight) * 100;

        if (scrollPercentage >= 60 && !emailAlreadySeen) {
          setEmailEligible(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => {
      clearTimeout(emailTimer);
      clearTimeout(pushTimer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Decide which popup should appear
  useEffect(() => {
    if (!cookieResolved || activePopup !== null) return;

    const emailAlreadySeen =
      localStorage.getItem("parenthesis-email-popup-seen") === "true";

    const pushAlreadySeen =
      localStorage.getItem("parenthesis-push-popup-seen") === "true";

    // Email gets priority over push notifications
    if (emailEligible && !emailAlreadySeen) {
      setActivePopup("email");
      return;
    }

    if (pushEligible && !pushAlreadySeen) {
      setActivePopup("push");
    }
  }, [cookieResolved, activePopup, emailEligible, pushEligible]);

  // Cookie actions
  const handleCookie = (choice) => {
    localStorage.setItem("parenthesis-cookie-consent", choice);
    setCookieResolved(true);
    setActivePopup(null);
  };

  // Email popup actions
  const handleEmailClose = () => {
    localStorage.setItem("parenthesis-email-popup-seen", "true");
    setActivePopup(null);
  };

  // Push popup actions
  const handlePushClose = () => {
    localStorage.setItem("parenthesis-push-popup-seen", "true");
    setActivePopup(null);
  };

  // User accepts push notification permission
  const handlePushAccept = async () => {
    if ("Notification" in window) {
      const permission = await Notification.requestPermission();

      localStorage.setItem("parenthesis-push-permission", permission);
    }

    handlePushClose();
  };

  return (
    <main className="">
      <Navbar />
      {/* Trending Topics Bar */}
      <div className="hidden sm:flex items-center gap-3 md:gap-5 lg:gap-6 p-2 list-none text-xs md:text-sm max-w-7xl mx-auto border-b border-(--cream-border-line) pb-4 md:pb-6 mt-4 shadow-md">
        <h2 className="text-(--orange-dark) uppercase text-[10px] md:text-[11px] lg:text-[12px] font-semibold tracking-widest shrink-0">
          Trending
        </h2>

        <li className="font-nav">Screen time</li>
        <li className="font-nav">Exam Stress</li>
        <li className="font-nav">Better Sleep</li>
        <li className="font-nav">Picky Eating</li>
        <li className="font-nav">Big Emotions</li>
        <li className="font-nav">Talking to teens</li>
        <li className="font-nav">Reading at Home</li>
      </div>
      {/* featured Section */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-12 flex flex-col lg:flex-row justify-between items-start gap-6">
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
          <p className="font-nav text-[11px]">30 Nov 2026 · 8 min read</p>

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

      {/* Section - Understanding Your Child */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-b-2 border-t-2 border-(--teal-dark)">
        {/* Section heading */}
        <div className="flex items-start justify-between gap-4">
          <h2 className="font-semibold font-logo text-lg sm:text-xl lg:text-2xl text-(--charcoal)">
            Understanding Your Child
          </h2>

          <button className="shrink-0 text-(--teal-dark) font-nav text-[13px] font-semibold cursor-pointer hover:underline">
            View all →
          </button>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-4">
          {/* Featured story */}
          <div className="min-w-0">
            <Image
              src="/images/img10.png"
              alt="Featured story about understanding children's behaviour"
              height={400}
              width={800}
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover rounded-lg shadow-lg w-full h-[220px] sm:h-[300px] lg:h-[350px]"
            />

            <p className="uppercase text-xs sm:text-sm text-(--orange-dark) font-semibold tracking-widest mt-4">
              Behaviour
            </p>

            <h3 className="text-2xl sm:text-3xl font-logo font-semibold mt-2">
              What a tantrum may be trying to tell you
            </h3>

            <p className="text-sm sm:text-[15px] mt-2 max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
              Looking beneath behaviour can change how we respond to it.
            </p>

            <p className="font-nav text-[11px] mt-2">
              24 Nov 2026 · 6 min read
            </p>

            <button className="text-(--teal-dark) font-nav text-[11px] mt-2 uppercase font-semibold cursor-pointer hover:underline">
              Read more →
            </button>
          </div>

          {/* Right content: Secondary stories */}
          <div className="min-w-0 flex flex-col gap-5 lg:gap-4">
            {/* Story 1 */}
            <div className="flex items-center gap-3 sm:gap-4 pb-5 border-b border-(--cream-border-line)">
              <Image
                src="/images/img3.png"
                alt="After-school conversations"
                height={150}
                width={150}
                sizes="(max-width: 640px) 110px, 150px"
                className="object-cover shrink-0 w-[110px] h-[90px] sm:w-[130px] sm:h-[100px] lg:w-[150px] lg:h-[100px] rounded-md"
              />

              <div className="min-w-0 flex-1 flex flex-col gap-2">
                <h3 className="font-nav text-[13px] sm:text-[14px] font-semibold">
                  Questions that open up after-school conversations
                </h3>

                <p className="font-nav text-[11px]">29 Nov 2026 · 6 min read</p>

                <button className="self-start text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                  Read more →
                </button>
              </div>
            </div>

            {/* Story 2 */}
            <div className="flex items-center gap-3 sm:gap-4 pb-5 border-b border-(--cream-border-line)">
              <Image
                src="/images/img4.png"
                alt="Homework and independent learning"
                height={180}
                width={180}
                sizes="(max-width: 640px) 110px, 150px"
                className="object-cover shrink-0 w-[110px] h-[90px] sm:w-[130px] sm:h-[100px] lg:w-[150px] lg:h-[100px] rounded-md"
              />

              <div className="min-w-0 flex-1 flex flex-col gap-2">
                <h3 className="font-nav text-[13px] sm:text-[14px] font-semibold">
                  Homework help that builds independence
                </h3>

                <p className="font-nav text-[11px]">28 Nov 2026 · 4 min read</p>

                <button className="self-start text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                  Read more →
                </button>
              </div>
            </div>

            {/* Story 3 */}
            <div className="flex items-center gap-3 sm:gap-4 pb-5 border-b border-(--cream-border-line)">
              <Image
                src="/images/img9.png"
                alt="Children learning through trying things independently"
                height={180}
                width={180}
                sizes="(max-width: 640px) 110px, 150px"
                className="object-cover shrink-0 w-[110px] h-[90px] sm:w-[130px] sm:h-[100px] lg:w-[150px] lg:h-[100px] rounded-md"
              />

              <div className="min-w-0 flex-1 flex flex-col gap-2">
                <h3 className="font-nav text-[13px] sm:text-[14px] font-semibold">
                  Letting children try before we step in
                </h3>

                <p className="font-nav text-[11px]">19 Nov 2026 · 3 min read</p>

                <button className="self-start text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                  Read more →
                </button>
              </div>
            </div>

            {/* Story 4 */}
            <div className="flex items-center gap-3 sm:gap-4">
              <Image
                src="/images/img8.png"
                alt="Encouraging children through praise"
                height={180}
                width={180}
                sizes="(max-width: 640px) 110px, 150px"
                className="object-cover shrink-0 w-[110px] h-[90px] sm:w-[130px] sm:h-[100px] lg:w-[150px] lg:h-[100px] rounded-md"
              />

              <div className="min-w-0 flex-1 flex flex-col gap-2">
                <h3 className="font-nav text-[13px] sm:text-[14px] font-semibold">
                  Praise that notices effort
                </h3>

                <p className="font-nav text-[11px]">27 Nov 2026 · 7 min read</p>

                <button className="self-start text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                  Read more →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Opportunities />

      {/* Parenting in Digital Age + Mental Health Section */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,840px)_minmax(0,1fr)] gap-8 lg:gap-6">
          {/* Main Content */}
          <div className="w-full min-w-0 flex flex-col border-t-2 border-(--teal-dark) pt-4">
            {/* Parenting in the Digital Age */}
            <div>
              <div className="flex items-center justify-between gap-3 mb-2">
                <h2 className="font-semibold font-logo text-xl sm:text-2xl text-(--charcoal)">
                  Parenting in the Digital Age
                </h2>

                <button className="shrink-0 text-(--teal-dark) font-nav text-[13px] font-semibold cursor-pointer hover:underline">
                  View all →
                </button>
              </div>

              <article className="grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 mt-4">
                {/* First Story Group */}
                <div className="min-w-0 flex flex-col gap-4">
                  <Image
                    src="/images/img5.png"
                    alt="Family media plan"
                    height={250}
                    width={400}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                    className="object-cover w-full h-[200px] sm:h-[180px] lg:h-[250px] rounded-lg"
                  />

                  <div className="flex items-start flex-col gap-2">
                    <p className="uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
                      Digital Parenting
                    </p>

                    <h3 className="font-nav text-[15px] font-semibold">
                      A family media plan everyone helps write
                    </h3>

                    <p className="text-[14px] max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                      Agreeing on rules together can make them easier to keep.
                    </p>

                    <p className="font-nav text-[13px]">
                      27 Nov 2026 · 6 min read
                    </p>

                    <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                      Read more →
                    </button>
                  </div>

                  <div className="flex items-start flex-col gap-2">
                    <p className="uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
                      Screen Habits
                    </p>

                    <h3 className="font-nav text-[15px] font-semibold">
                      Screen-free corners that actually get used
                    </h3>

                    <p className="font-nav text-[13px]">
                      18 Nov 2026 · 3 min read
                    </p>

                    <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                      Read more →
                    </button>
                  </div>
                </div>

                {/* Second Story Group */}
                <div className="min-w-0 flex flex-col gap-4">
                  <Image
                    src="/images/img11.png"
                    alt="Online safety"
                    height={250}
                    width={400}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                    className="object-cover object-center w-full h-[200px] sm:h-[180px] lg:h-[250px] rounded-lg"
                  />

                  <div className="flex items-start flex-col gap-2">
                    <p className="uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
                      Online Safety
                    </p>

                    <h3 className="font-nav text-[15px] font-semibold">
                      How to talk about strangers online
                    </h3>

                    <p className="text-[14px] max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                      A calm conversation helps children know when to ask for
                      help.
                    </p>

                    <p className="font-nav text-[13px]">
                      24 Nov 2026 · 5 min read
                    </p>

                    <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                      Read more →
                    </button>
                  </div>

                  <div className="flex items-start flex-col gap-2">
                    <p className="uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
                      Learning Apps
                    </p>

                    <h3 className="font-nav text-[15px] font-semibold">
                      Questions to ask before downloading
                    </h3>

                    <p className="font-nav text-[13px]">
                      14 Nov 2026 · 4 min read
                    </p>

                    <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                      Read more →
                    </button>
                  </div>
                </div>
              </article>
            </div>

            {/* Mental Health & Emotional Wellbeing */}
            <section className="border-t-2 border-(--teal-dark) pt-4">
              <div className="flex items-center justify-between gap-3 mb-2">
                <h2 className="font-semibold font-logo text-xl sm:text-2xl text-(--charcoal)">
                  Mental Health & Emotional Wellbeing
                </h2>

                <button className="shrink-0 text-(--teal-dark) font-nav text-[13px] font-semibold cursor-pointer hover:underline">
                  View all →
                </button>
              </div>

              <article className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 pb-6 mt-4">
                {/* Story 1 */}
                <div className="min-w-0 flex flex-col gap-4">
                  <Image
                    src="/images/img10.png"
                    alt="Naming feelings with young children"
                    height={220}
                    width={280}
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 280px"
                    className="object-cover w-full h-[180px] sm:h-[190px] lg:h-[220px] rounded-lg"
                  />

                  <div className="flex items-start flex-col gap-2">
                    <p className="uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
                      Emotions
                    </p>

                    <h3 className="font-nav text-[15px] font-semibold">
                      Naming feelings with young children
                    </h3>

                    <p className="text-[14px] max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                      Simple words give children a place to start.
                    </p>

                    <p className="font-nav text-[13px]">
                      26 Nov 2026 · 4 min read
                    </p>

                    <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                      Read more →
                    </button>
                  </div>
                </div>

                {/* Story 2 */}
                <div className="min-w-0 flex flex-col gap-4">
                  <Image
                    src="/images/img13.png"
                    alt="Parent wellbeing"
                    height={220}
                    width={280}
                    sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 280px"
                    className="object-cover object-center w-full h-[180px] sm:h-[190px] lg:h-[220px] rounded-lg"
                  />

                  <div className="flex items-start flex-col gap-2">
                    <p className="uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
                      Parent Wellbeing
                    </p>

                    <h3 className="font-nav text-[15px] font-semibold">
                      When you need a pause before replying
                    </h3>

                    <p className="text-[14px] max-w-3xl text-[#545D59] tracking-normal leading-[23px]">
                      Looking after your own calm helps the whole home.
                    </p>

                    <p className="font-nav text-[13px]">
                      22 Nov 2026 · 5 min read
                    </p>

                    <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                      Read more →
                    </button>
                  </div>
                </div>

                {/* Sponsored Ad */}
                <div className="min-w-0 flex flex-col gap-4">
                  <div className="w-full h-[180px] sm:h-[190px] lg:h-[220px] border border-dashed border-(--charcoal) rounded-lg flex items-center justify-center">
                    <span className="font-nav text-sm text-(--grey)">
                      Advertisement
                    </span>
                  </div>

                  <div className="flex items-start flex-col gap-2">
                    <p className="uppercase text-[15px] text-(--orange-dark) font-semibold tracking-widest">
                      Sponsored Ads
                    </p>

                    <h3 className="font-nav text-[15px] font-semibold">
                      Sponsor headline here
                    </h3>

                    <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                      Read more →
                    </button>
                  </div>
                </div>
              </article>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="w-full min-w-0 flex flex-col gap-6 border-t-2 border-(--teal-dark) pt-4">
            {/* Most-read Stories */}
            <div className="flex flex-col gap-4">
              <h2 className="font-logo font-semibold text-xl text-(--charcoal)">
                Most-read stories
              </h2>

              {/* Rank 1 */}
              <div className="flex items-start gap-4 border-b border-(--cream-line) pb-3">
                <div className="shrink-0">
                  <h3 className="font-logo font-semibold text-(--orange-dark) text-3xl sm:text-4xl">
                    1
                  </h3>
                </div>

                <div className="min-w-0 flex flex-col gap-1">
                  <h3 className="font-logo text-base sm:text-lg text-(--charcoal)">
                    How to listen so your child keeps talking
                  </h3>

                  <p className="font-nav text-xs text-(--grey)">
                    Parenting · 8 min read
                  </p>
                </div>
              </div>

              {/* Rank 2 */}
              <div className="flex items-start gap-4 border-b border-(--cream-line) pb-3">
                <div className="shrink-0">
                  <h3 className="font-logo font-semibold text-(--orange-dark) text-3xl sm:text-4xl">
                    2
                  </h3>
                </div>

                <div className="min-w-0 flex flex-col gap-1">
                  <h3 className="font-logo text-base sm:text-lg text-(--charcoal)">
                    Building a bedtime routine that lasts
                  </h3>

                  <p className="font-nav text-xs text-(--grey)">
                    Parenting · 5 min read
                  </p>
                </div>
              </div>

              {/* Rank 3 */}
              <div className="flex items-start gap-4 border-b border-(--cream-line) pb-3">
                <div className="shrink-0">
                  <h3 className="font-logo font-semibold text-(--orange-dark) text-3xl sm:text-4xl">
                    3
                  </h3>
                </div>

                <div className="min-w-0 flex flex-col gap-1">
                  <h3 className="font-logo text-base sm:text-lg text-(--charcoal)">
                    A family media plan everyone helps write
                  </h3>

                  <p className="font-nav text-xs text-(--grey)">
                    Digital · 6 min read
                  </p>
                </div>
              </div>

              {/* Rank 4 */}
              <div className="flex items-start gap-4 border-b border-(--cream-line) pb-3">
                <div className="shrink-0">
                  <h3 className="font-logo font-semibold text-(--orange-dark) text-3xl sm:text-4xl">
                    4
                  </h3>
                </div>

                <div className="min-w-0 flex flex-col gap-1">
                  <h3 className="font-logo text-base sm:text-lg text-(--charcoal)">
                    What a tantrum may be trying to tell you
                  </h3>

                  <p className="font-nav text-xs text-(--grey)">
                    Behaviour · 6 min read
                  </p>
                </div>
              </div>

              {/* Rank 5 */}
              <div className="flex items-start gap-4 border-b border-(--cream-line) pb-3">
                <div className="shrink-0">
                  <h3 className="font-logo font-semibold text-(--orange-dark) text-3xl sm:text-4xl">
                    5
                  </h3>
                </div>

                <div className="min-w-0 flex flex-col gap-1">
                  <h3 className="font-logo text-base sm:text-lg text-(--charcoal)">
                    Revision that leaves room to rest
                  </h3>

                  <p className="font-nav text-xs text-(--grey)">
                    Study skills · 6 min read
                  </p>
                </div>
              </div>
            </div>

            {/* Sidebar Advertisement */}
            <div className="w-full max-w-[300px] aspect-[6/5] border border-dashed border-(--grey) flex items-center justify-center">
              <span className="font-nav text-sm text-(--grey)">
                Advertisement
              </span>
            </div>
          </aside>
        </div>
      </section>

      {/* MAKE SENSE OF EDUCATION */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 border-b-2 border-(--teal-dark)">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mt-4">
          {/* Left Column */}
          <div className="min-w-0 border-t-2 border-(--teal-dark) pt-2">
            <h2 className="font-semibold font-logo text-(--charcoal) text-xl sm:text-2xl lg:text-3xl mb-5 sm:mb-6">
              Make sense of education
            </h2>

            <div className="flex flex-col gap-8 sm:gap-10 items-start">
              <div className="w-full border-b border-(--cream-line) pb-6">
                <h3 className="text-xl sm:text-2xl font-logo font-medium mt-2">
                  APAAR ID, ABC and NCrF: What’s the difference?
                </h3>
                <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                  Read more →
                </button>
              </div>

              <div className="w-full border-b border-(--cream-line) pb-6">
                <h3 className="text-xl sm:text-2xl font-logo font-medium mt-2">
                  What is the school credit system?
                </h3>
                <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                  Read more →
                </button>
              </div>

              <div className="w-full border-b border-(--cream-line) pb-6">
                <h3 className="text-xl sm:text-2xl font-logo font-medium mt-2">
                  Why do we forget what we just studied?
                </h3>
                <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                  Read more →
                </button>
              </div>

              <div>
                <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline border-b-2 border-(--teal-dark) pb-2">
                  Read all explainers →
                </button>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex flex-col gap-4 min-w-0 border-t-2 border-(--teal-dark) pt-2">
            <h2 className="font-semibold font-logo text-(--charcoal) text-xl sm:text-2xl lg:text-3xl mb-2">
              Useful resources to bookmark
            </h2>

            {/* Resource 1 */}
            <div className="flex items-center gap-3 sm:gap-4 pb-5 sm:pb-6">
              <Image
                src="/images/img5.png"
                alt="Free learning resources for school students"
                width={300}
                height={200}
                sizes="(max-width: 640px) 110px, (max-width: 1024px) 150px, 150px"
                className="object-cover shrink-0 w-[110px] h-[85px] sm:w-[130px] sm:h-[90px] lg:w-[150px] lg:h-[100px] rounded-md"
              />

              <div className="flex flex-col flex-1 gap-2 min-w-0">
                <h3 className="font-nav text-sm sm:text-base font-medium break-words">
                  Free learning resources for school students
                </h3>
                <button className="self-start text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                  Read more →
                </button>
              </div>
            </div>

            {/* Resource 2 */}
            <div className="flex items-center gap-3 sm:gap-4 pb-5 sm:pb-6">
              <Image
                src="/images/img4.png"
                alt="Study planners and revision tools"
                width={300}
                height={200}
                sizes="(max-width: 640px) 110px, (max-width: 1024px) 150px, 150px"
                className="object-cover shrink-0 w-[110px] h-[85px] sm:w-[130px] sm:h-[90px] lg:w-[150px] lg:h-[100px] rounded-md"
              />

              <div className="flex flex-col flex-1 gap-2 min-w-0">
                <h3 className="font-nav text-sm sm:text-base font-medium break-words">
                  Study planners and revision tools
                </h3>
                <button className="self-start text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                  Read more →
                </button>
              </div>
            </div>

            {/* Resource 3 */}
            <div className="flex items-center gap-3 sm:gap-4 pb-5 sm:pb-6">
              <Image
                src="/images/img1.png"
                alt="Books children might enjoy"
                width={300}
                height={200}
                sizes="(max-width: 640px) 110px, (max-width: 1024px) 150px, 150px"
                className="object-cover shrink-0 w-[110px] h-[85px] sm:w-[130px] sm:h-[90px] lg:w-[150px] lg:h-[100px] rounded-md"
              />

              <div className="flex flex-col flex-1 gap-2 min-w-0">
                <h3 className="font-nav text-sm sm:text-base font-medium break-words">
                  Books children might enjoy
                </h3>
                <button className="self-start text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                  Read more →
                </button>
              </div>
            </div>
            <div>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline border-b-2 border-(--teal-dark) pb-2">
                Explore learning resources →
              </button>
            </div>
          </div>
        </div>
      </section>
      {/* Learning and Education */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Section Heading */}
        <div className="flex items-start justify-between gap-3">
          <h1 className="font-semibold font-logo text-lg sm:text-xl lg:text-2xl text-(--charcoal)">
            Learning & Education
          </h1>

          <button className="shrink-0 text-(--teal-dark) font-nav text-xs sm:text-[13px] font-semibold cursor-pointer hover:underline">
            View all →
          </button>
        </div>

        {/* Articles Grid */}
        <article className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-6 mt-4">
          {/* Column 1 */}
          <div className="flex flex-col gap-5 border-b border-(--cream-border-line) pb-6">
            <Image
              src="/images/img8.png"
              alt="Education and learning"
              height={220}
              width={400}
              className="object-cover w-full h-[200px] sm:h-[180px] lg:h-[220px] rounded-lg"
            />

            <div className="w-full flex flex-col items-start gap-2">
              <p className="uppercase text-sm text-(--orange-dark) font-semibold tracking-widest">
                Education & Learning
              </p>
              <h2 className="text-[15px] font-semibold">
                Settling into a new school term
              </h2>
              <p className="text-sm text-(--grey) leading-[23px]">
                Predictable routines can ease the return to class.
              </p>
              <p className="font-nav text-[13px]">25 Nov 2026 · 5 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                Read more →
              </button>

              <p className="uppercase text-sm text-(--orange-dark) font-semibold tracking-widest mt-3">
                School life
              </p>
              <h2 className="text-[15px] font-semibold">
                Talking with teachers as a partnership
              </h2>
              <p className="font-nav text-[13px]">12 Nov 2026 · 3 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                Read more →
              </button>

              <p className="uppercase text-sm text-(--orange-dark) font-semibold tracking-widest mt-3">
                School life
              </p>
              <h2 className="text-[15px] font-semibold">
                Packing a calmer school morning
              </h2>
              <p className="font-nav text-[13px]">12 Nov 2026 · 3 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                Read more →
              </button>
            </div>
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-5 border-b border-(--cream-border-line) pb-6">
            <Image
              src="/images/img1.png"
              alt="Reading and curiosity"
              height={220}
              width={400}
              className="object-cover object-center w-full h-[200px] sm:h-[180px] lg:h-[220px] rounded-lg"
            />

            <div className="w-full flex flex-col items-start gap-2">
              <p className="uppercase text-sm text-(--orange-dark) font-semibold tracking-widest">
                Reading
              </p>
              <h2 className="text-[15px] font-semibold">
                Reading together beyond the early years
              </h2>
              <p className="text-sm text-(--grey) leading-[23px]">
                Time outside offers new things to question.
              </p>
              <p className="font-nav text-[13px]">20 Nov 2026 · 4 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                Read more →
              </button>

              <p className="uppercase text-sm text-(--orange-dark) font-semibold tracking-widest mt-3">
                Reading
              </p>
              <h2 className="text-[15px] font-semibold">
                Encouraging curiosity outdoors
              </h2>
              <p className="font-nav text-[13px]">20 Nov 2026 · 4 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                Read more →
              </button>

              <p className="uppercase text-sm text-(--orange-dark) font-semibold tracking-widest mt-3">
                Reading
              </p>
              <h2 className="text-[15px] font-semibold">
                Encouraging curiosity outdoors
              </h2>
              <p className="font-nav text-[13px]">20 Nov 2026 · 4 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                Read more →
              </button>
            </div>
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-5 border-b border-(--cream-border-line) pb-6">
            <Image
              src="/images/img4.png"
              alt="Study skills"
              height={220}
              width={400}
              className="object-cover w-full h-[200px] sm:h-[180px] lg:h-[220px] rounded-lg"
            />

            <div className="w-full flex flex-col items-start gap-2">
              <p className="uppercase text-sm text-(--orange-dark) font-semibold tracking-widest">
                Study Skills
              </p>
              <h2 className="text-[15px] font-semibold">
                Revision that leaves room to rest
              </h2>
              <p className="text-sm text-(--grey) leading-[23px]">
                Short sessions and breaks can feel more manageable.
              </p>
              <p className="font-nav text-[13px]">16 Nov 2026 · 6 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                Read more →
              </button>

              <p className="uppercase text-sm text-(--orange-dark) font-semibold tracking-widest mt-3">
                Study Skills
              </p>
              <h2 className="text-[15px] font-semibold">
                Planning the week together
              </h2>
              <p className="font-nav text-[13px]">12 Nov 2026 · 3 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                Read more →
              </button>

              <p className="uppercase text-sm text-(--orange-dark) font-semibold tracking-widest mt-3">
                Study Skills
              </p>
              <h2 className="text-[15px] font-semibold">
                Why we forget what we just studied
              </h2>
              <p className="font-nav text-[13px]">12 Nov 2026 · 3 min read</p>
              <button className="text-(--teal-dark) font-nav text-[11px] uppercase font-semibold cursor-pointer hover:underline">
                Read more →
              </button>
            </div>
          </div>
        </article>
      </section>

      <About />
      <Footer />
      {/* Cookie popup */}
      {activePopup === "cookie" && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">
          {/* Popup box */}
          <div className="relative bg-(--b-cream) rounded-xl border border-(--b-cream) flex gap-4 flex-col px-6 py-6 items-center justify-center md:h-[300px] w-[300px]">
            {/* Close button */}
            <button
              type="button"
              onClick={handleCookie}
              className="absolute right-3 top-3 z-50 h-7 w-7 flex items-center justify-center text-lg text-(--charcoal) cursor-pointer"
              aria-label="Close popup"
            >
              ✕
            </button>

            {/* Cookie icon */}
            <div className="rounded-[50%] h-[50px] w-[50px] bg-(--teal-dark) flex items-center justify-center shrink-0">
              <div className="relative">
                <Image
                  src="/icon/cookie.png"
                  alt="Cookie"
                  height={30}
                  width={30}
                />
                <span className="h-[4px] w-[4px] rounded-full bg-(--orange-dark) absolute top-[20%] left-[30%]"></span>
                <span className="h-[4px] w-[4px] rounded-full bg-(--orange-dark) absolute top-[52%] left-[25%]"></span>
                <span className="h-[4px] w-[4px] rounded-full bg-(--orange-dark) absolute bottom-[25%] right-[28%]"></span>
              </div>
            </div>

            <h1 className="font-medium text-(--charcoal) font-logo text-xl">
              We use cookies
            </h1>

            <p className="text-(--grey) font-nav text-sm text-center">
              We use cookies to ensure that we give you the best experience on
              our website.
            </p>

            <button
              className="py-3 px-6 w-full text-white text-[13px] bg-(--teal-dark) rounded-3xl cursor-pointer shadow-lg"
              onClick={() => handleCookie("accepted")}
            >
              Accept All cookies
            </button>

            <button
              className="py-2 px-4 w-full text-(--charcoal) text-[13px] bg-white border border-(--cream-border-line) rounded-3xl cursor-pointer shadow-lg"
              onClick={() => handleCookie("rejected")}
            >
              Reject
            </button>
          </div>
        </div>
      )}

      {/* Email popUp */}
      {activePopup === "email" && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">
          <div className="  relative bg-(--b-cream) rounded-xl h-[500px] w-[400px] border border-(--b-cream) flex gap-4 flex-col px-4 py-6 items-center justify-center md:h-[300px] w-[300px] inset-0 z-99">
            <div className="w-full flex justify-end">
              <button
                type="button"
                onClick={handleEmailClose}
                className="absolute top-3 right-3 z-50 text-xl text-(--charcoal) cursor-pointer"
                aria-label="Close popup"
              >
                ✕
              </button>
            </div>
            <div className=" relative rounded-[50%] h-[50px] w-[50px] bg-(--teal-dark) flex items-center justify-center shrink-0">
              <div className="relative">
                <Image
                  src="/icon/Email.png"
                  alt="Email_Image"
                  height={30}
                  width={30}
                  className="relative"
                />

                <Image
                  src="/icon/Email2.png"
                  alt="EmailBox"
                  width={30}
                  height={30}
                  className="absolute top-[10%] "
                />
                <span className="h-[9px] w-[9px] rounded-[50%] bg-(--orange-dark) absolute top-[-18%] left-[80%]"></span>
              </div>
            </div>
            <h1 className="font-medium text-(--charcoal) font-logo text-xl">
              Subscribe to Parenthesis
            </h1>

            <p className=" text-(--grey) font-nav text-sm font-md text-center ">
              We&apos;ll email you new articles. Unsubscribe anytime.
            </p>
            <input
              className="py-2 px-4 w-full text-[--charcoal] text-sm bg-white  border border-(--cream-border-line) rounded-3xl  shadow-lg "
              placeholder={"Your email address"}
            />

            <button className="py-3 px-6 w-full text-white text-sm bg-(--teal-dark) rounded-3xl cursor-pointer shadow-lg">
              Subscribe
            </button>
          </div>
        </div>
      )}

      {/* Push Notifications popup */}
      {activePopup === "push" && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50 p-4">
          <div className="  relative bg-(--b-cream) rounded-xl h-[400px] w-[400px] border border-(--b-cream) flex gap-4 flex-col px-4 py-6 items-center justify-center md:h-[300px] w-[300px] inset-0 z-99">
            <div className="w-full flex justify-end">
              <button
                type="button"
                onClick={handlePushClose}
                className="absolute top-3 right-4 text-xl text-(--charcoal) cursor-pointer"
                aria-label="Close popup"
              >
                ✕
              </button>
            </div>
            <div className="rounded-[50%] h-[50px] w-[50px] bg-(--teal-dark) flex items-center justify-center shrink-0">
              <div className="relative">
                <Image
                  src="/icon/Bellicon.png"
                  alt="Email_Image"
                  height={25}
                  width={25}
                  className="relative"
                />

                <Image
                  src="/icon/Bell.png"
                  alt="EmailBox"
                  width={11}
                  height={11}
                  className="absolute top-[100%] left-[25%] "
                />
                <span className="h-[9px] w-[9px] rounded-[50%] bg-(--orange-dark) absolute top-[-19%] left-[60%]"></span>
              </div>
            </div>
            <h1 className="font-medium text-(--charcoal) font-logo text-xl">
              We value Your Privacy
            </h1>

            <p className=" text-(--grey) font-nav text-sm font-md text-center">
              We’d like to send you updates and important notifications. Please
              give us your consent to stay informed.
            </p>
            <button
              className="py-2 px-4 w-full text-[--charcoal] text-sm bg-white  border border-(--cream-border-line) rounded-3xl  shadow-lg cursor-pointer"
              onClick={handlePushClose}
            >
              Dismiss
            </button>

            <button
              className="py-3 px-6 mb-2 w-full text-white text-sm bg-(--teal-dark) rounded-3xl cursor-pointer shadow-lg"
              onClick={handlePushAccept}
            >
              Accept
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
