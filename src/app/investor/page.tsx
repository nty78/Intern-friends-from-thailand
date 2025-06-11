"use client";

import React, { useEffect, useRef, useState } from "react";
import InvestmentForm from "@/shared/components/InvestmentForm";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import ImageComponent from "@/shared/components/Image";

function Page() {
  // ⬆️ ตัวแปรอยู่บนสุด
  const timeline2Ref = useRef<HTMLDivElement>(null);
  const timeline3Ref = useRef<HTMLDivElement>(null);

  const [activeTimeline] = useState<"none" | "timeline2" | "timeline3">("none");

  // ⬆️ useEffect อยู่กลาง
  useEffect(() => {
    const onScroll = () => {
      const point = document.getElementById("scroll-point");
      const road = document.getElementById("road-time-line");

      if (point && road) {
        const rect = point.getBoundingClientRect();
        const pointTop = rect.top + window.scrollY - 130;
        const pointHeight = point.offsetHeight;

        const scrollPercent = Math.min(
          Math.max(((window.scrollY - pointTop) / pointHeight) * 100, 0),
          100
        );

        road.style.height = `${scrollPercent}%`;
      }

      const timelines = document.querySelectorAll(".time-line");
      timelines.forEach((e, i) => {
        const position = e.querySelector(".time-line-position");
        if (e.getBoundingClientRect().top <= 100) {
          if (position && i !== 0) position.classList.add("!bg-primary");
        } else {
          if (position && i !== 0) position.classList.remove("!bg-primary");
        }
      });
    };

    window.addEventListener("scroll", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div>
      <div className="relative w-full h-[960px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full">
            <ImageComponent
              src="/temple.jpg"
              alt="Temple Background"
              priority
              classNames="object-cover object-center"
            />
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[200px] bg-gradient-to-b from-transparent to-white z-10" />
        </div>

        {/* Content */}
        <div className="relative z-20 max-w-auto h-[447px] px-[40px] flex flex-col gap-[10px] justify-center items-center text-center">
          <div className="flex flex-col gap-[10px] items-center text-center">
            <h1 className="text-4xl text-primary md:text-5xl font-extrabold font-title leading-none">
              Invest in the Future
            </h1>
            <h2 className="text-base md:text-lg font-normal">
              of Travel in Thailand
            </h2>
          </div>
          <div className="flex flex-col items-center">
            <h5 className="max-w-auto font-title font-normal text-[32px] leading-[100%] text-black text-center">
              “combining technology with local knowledge to provide
            </h5>
            <h5 className="max-w-auto font-title font-normal text-[32px] leading-[100%] text-black text-center">
              tourists with a more authentic and enhanced travel experience{" "}
              <br />
              in Thailand.”
            </h5>
          </div>
        </div>

        {/* Buttons at bottom of image */}
        <div className="absolute bottom-[120px] left-0 right-0 z-20 flex justify-center gap-4">
          <button
            onClick={() =>
              document
                .getElementById("our-journey")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="flex items-center gap-2 px-6 py-2 bg-black text-white rounded-full shadow-md hover:bg-gray-900 transition"
          >
            <ArrowForwardIcon fontSize="small" />
            Our Journey
          </button>

          <button
            onClick={() =>
              document
                .getElementById("why-us")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="flex items-center gap-2 px-6 py-2 bg-black text-white rounded-full shadow-md hover:bg-gray-900 transition"
          >
            <ArrowForwardIcon fontSize="small" />
            Why Us?
          </button>

          <button
            onClick={() =>
              document
                .getElementById("join-us")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="flex items-center gap-2 px-6 py-2 bg-black text-white rounded-full shadow-md hover:bg-gray-900 transition"
          >
            <ArrowForwardIcon fontSize="small" />
            Join Us
          </button>
        </div>
      </div>

      {/* ส่วนกลาง - หัวข้อ */}
      <div id="our-journey" className="relative">
        <div className="w-[1240px] mx-auto mt-[128px] h-[72px] font-display font-bold text-[48px] leading-[100%] tracking-normal text-center flex flex-col justify-center items-center">
          <h3>
            <span className="text-black">A </span>
            <span className="text-primary">Journey</span>
          </h3>
          <h4 className="text-black font-display font-bold text-[32px] leading-[100%] tracking-normal m-0">
            Worth Following
          </h4>
        </div>
      </div>

      {/* ส่วนไทม์ไลน์ */}
      <div
        id="scroll-point"
        className="w-full bg-white py-20 flex justify-center"
      >
        <div className="w-full max-w-[1240px] relative px-4 [&>.time-line]:py-12">
          {/* เส้น timeline */}
          <div className="absolute left-1/2 top-0 bottom-0 w-4 bg-gray-200 transform -translate-x-1/2 z-0">
            <div
              id="road-time-line"
              className="relative w-full bg-primary"
            ></div>
          </div>

          {/* Timeline item 1 */}
          <div className="time-line flex flex-col md:flex-row items-start justify-center relative">
            <div className="hidden md:flex w-1/2 justify-end pr-8" />
            <div className="time-line-position w-[56px] h-[56px] bg-blue-600 rounded-full  z-10 absolute left-1/2 transform -translate-x-1/2" />
            <div className="w-full md:w-1/2 mt-16 md:mt-0 ml-auto text-right md:text-left md:pl-8">
              <h3 className="font-bold text-xl text-gray-900">Since 2022</h3>
              <p className="text-gray-600 mt-2">
                {`We've been creating engaging,`}
                <br />
                Thailand-exclusive travel content,
                <br />
                gaining popularity across multiple
                <br />
                platforms.
              </p>
            </div>
          </div>

          {/* Timeline item 2 */}
          <div className="time-line flex flex-col md:flex-row items-start justify-center relative">
            <div className="w-full md:w-1/2 mt-16 md:mt-0 ml-auto text-right md:text-right md:pr-8">
              <h3 className="text-2xl font-bold text-black">In 2025,</h3>
              <p className="text-gray-600 mt-2">
                we proudly reached 500,000 <br />
                followers worldwide.
              </p>
              <p>
                Our audience values our local expertise and <br />
                relies on our trusted recommendations. Many <br />
                are repeat visitors or actively planning trips to <br />
                Thailand.
              </p>
            </div>
            <div
              ref={timeline2Ref}
              className={`time-line-position w-[56px] h-[56px] bg-gray-300 rounded-full z-10 absolute left-1/2 transform -translate-x-1/2 ${activeTimeline === "timeline2" ? "bg-primary" : "bg-gray-300"}`}
            />
            <div className="hidden md:flex w-1/2" />
          </div>

          {/* Timeline item 3 */}
          <div className="time-line flex flex-col md:flex-row items-start justify-center relative">
            <div className="hidden md:flex w-1/2 justify-end pr-8" />
            <div
              ref={timeline3Ref}
              className={`time-line-position w-[56px] h-[56px] bg-gray-300 rounded-full z-10 absolute left-1/2 transform -translate-x-1/2 ${activeTimeline === "timeline3" ? "bg-primary" : "bg-gray-300"}`}
            />
            <div className="w-full md:w-1/2 mt-16 md:mt-0 ml-auto text-right md:text-left md:pl-8">
              <h3 className="font-bold text-xl text-gray-900">
                Now, we’re evolving into <br />
                <span className="text-2xl font-bold text-black">
                  a travel-tech <br />
                  startup,
                </span>
              </h3>
              <p className="text-gray-600 mt-2">
                leveraging technology to connect <br />
                international tourists with authentic <br />
                Thai experiences and offering travel <br />
                products and services that enhance <br />
                every journey.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ส่วนฟอร์ม */}
      <div className="flex flex-col xl:flex-row container !p-0 mx-auto overflow-hidden rounded-[40px] bg-white  relative h-auto  xl:min-h-[899px] mb-[100px]">
        {/* ฝั่งซ้าย - ข้อความ */}
        <div className="bg-gray-200 xl:h-[950px] flex flex-col justify-start items-start w-full xl:w-[733px] gap-8 px-6 py-12 xl:p-[72px]">
          <h2 className="max-w-[436px] text-black font-bold !text-[64px] leading-tight sm:leading-[1.2] xl:leading-[72px] font-title">
            &quot;EVERYTHING STARTS WITH{" "}
            <span className="text-primary">A WILL</span>&quot;
          </h2>

          <p className="max-w-full sm:max-w-[589px] text-base sm:text-lg font-title text-black leading-relaxed">
            Chon is a proud local Thai with a lifelong passion for travel and
            culture. His journey began in 1996 at an English summer camp in the
            UK, followed by an exchange year in the U.S. He holds a degree in
            Tourism Management from Mahidol University and a Master’s in
            Entrepreneurship.
          </p>
          <p className="max-w-full sm:max-w-[589px] text-base sm:text-lg font-title text-black leading-relaxed">
            With years of experience in hospitality, aviation, and now as a
            Founder and CEO of Friends from Thailand. Chon is dedicated to
            bridging the gap between international tourists and Thailand.
          </p>
          <p className="max-w-full sm:max-w-[589px] text-base sm:text-lg font-title text-black leading-relaxed">
            Chon is dedicated to bridging the gap between international tourists
            and Thailand. Combination of travel expertise, business knowledge, a
            deep love for Thailand, and years of industry experience.
          </p>
          <p className="max-w-full sm:max-w-[589px] text-base sm:text-lg font-title text-black leading-relaxed">
            Chon is committed to connecting travelers with authentic local
            experiences that make every trip to Thailand unforgettable.
          </p>
        </div>

        {/* ฝั่งขวา - รูปภาพ */}
        <div className="relative w-full xl:w-[467px] aspect-[3/4] xl:h-[950px] pt-[64px] px-[48px] pb-[64px] flex flex-col gap-[10px] overflow-hidden rounded-none xl:rounded-r-[40px]">
          <div>
            <ImageComponent
              src="/people/chon.jpg"
              alt="Contact"
              classNames="object-cover rounded-none xl:rounded-r-[40px]"
              priority
            />
          </div>
          {/* ข้อความบริเวณมุมล่างซ้าย */}
          <div className="absolute bottom-[32px] left-[24px] xl:bottom-[64px] xl:left-[48px] text-white bg-opacity-50 px-3 py-2 rounded">
            <h2 className="font-bold text-[24px] xl:text-[32px] leading-[100%]">
              CHON
            </h2>
            <h6 className="text-sm xl:text-lg font-title leading-[100%]">
              Founder & CEO
            </h6>
          </div>
        </div>
      </div>

      {/* รูปภาพใต้ฟอร์ม */}
      <div className="relative w-full aspect-[16/9] md:aspect-[21/9] xl:h-[960px] flex items-center justify-center overflow-hidden">
        <div>
          <ImageComponent
            src="/people/temple_view.svg"
            alt="Temple Views"
            priority
            classNames="object-cover object-center"
          />
        </div>
      </div>

      {/* พื้นที่สีฟ้า */}
      <div
        id="why-us"
        className="relative mx-auto bg-primary flex flex-col gap-12 md:gap-16 pt-10 md:pt-[120px] px-4 md:px-[40px] pb-10 md:pb-[120px]"
      >
        <div className="w-full max-w-[1280px] flex flex-col gap-8 md:gap-[48px] pt-10 md:pt-[80px] px-4 md:px-[40px] pb-10 md:pb-[80px] mx-auto">
          <h1 className="w-full max-w-[1240px] font-bold text-display text-white text-center mx-auto text-2xl sm:text-3xl md:text-5xl lg:text-[64px] leading-tight md:h-[82px]">
            Why Invest in Friends from Thailand?
          </h1>

          <div className="flex flex-col gap-6 w-full max-w-[653px] mx-auto">
            {/* ชุดที่ 1 */}
            <div className="flex items-start gap-4 md:gap-[16px]">
              <div className="relative !w-[60px] !h-[52px]">
                <div>
                  <ImageComponent
                    src="/Market Demand.svg"
                    alt="Investment Icon"
                    classNames="object-contain"
                    priority
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <h3 className="text-white font-title font-bold text-lg md:text-2xl leading-tight tracking-normal max-w-[356px]">
                  Proven Market Demand
                </h3>
                <p className="text-white font-body font-normal text-sm md:text-base leading-snug tracking-normal max-w-[541px]">
                  Proven Market Demand – The rising number of international
                  visitors to Thailand, combined with our rapidly growing
                  audience, highlights strong demand.
                </p>
              </div>
            </div>

            {/* ชุดที่ 2 */}
            <div className="flex items-start gap-4 md:gap-[16px]">
              <div className="relative !w-[60px] !h-[52px]">
                <div>
                  <ImageComponent
                    src="/Scalable Model.svg"
                    alt="Investment Icon"
                    classNames="object-contain"
                    priority
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <h3 className="text-white font-title font-bold text-lg md:text-2xl leading-tight tracking-normal max-w-[356px]">
                  Unique, Scalable Model
                </h3>
                <p className="text-white font-body font-normal text-sm md:text-base leading-snug tracking-normal max-w-[541px]">
                  Our deep local expertise gives us a competitive edge — not
                  just in what we offer, but in how we present it. This makes
                  our platform difficult to replicate and drives sustainable
                  growth that benefits both travelers and local communities.
                </p>
              </div>
            </div>

            {/* ชุดที่ 3 */}
            <div className="flex items-start gap-4 md:gap-[16px]">
              <div className="relative !w-[60px] !h-[52px]">
                <div>
                  <ImageComponent
                    src="/Growing Revenue.svg"
                    alt="Investment Icon"
                    classNames="object-contain"
                    priority
                  />
                </div>
              </div>
              <div className="flex flex-col">
                <h3 className="text-white font-title font-bold text-lg md:text-2xl leading-tight tracking-normal max-w-[401px]">
                  Diverse Revenue Streams
                </h3>
                <p className="text-white font-body font-normal text-sm md:text-base leading-snug tracking-normal max-w-[541px]">
                  from digital travel guides and local service listings to
                  bookable experiences. Each element offers unique income
                  opportunities, creating a sustainable and scalable business
                  model. Local Thais can earn from what they love, while
                  travelers enjoy deeper, more meaningful experiences in
                  Thailand.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* พื้นที่สี่เหลี่ยม แบ่งซ้าย-ขวา */}
        <div className="mx-auto flex flex-col md:flex-row h-[600px] md:h-[600px] bg-white rounded-[40px] shadow-lg overflow-hidden mb-[100px]">
          {/* ฝั่งซ้าย */}
          <div className=" p-6 md:p-[72px] flex flex-col justify-center bg-gray-100 gap-8 md:gap-[64px]">
            <h2 className="text-xl md:text-3xl font-bold font-title text-black mb-4 leading-snug">
              More Than Just <br />
              Investment — <br />
              <span className="text-primary">JUST INVESTMENT</span>
            </h2>

            <div className=" flex flex-col gap-4 md:gap-[24px]">
              <h6 className="text-sm md:text-base font-body text-black leading-[150%] font-bold">
                We don’t focus on your money—we focus on your vision,
                commitment, and love for Thailand.
              </h6>
              <h6 className="font-title font-normal text-sm md:text-base leading-[130%] tracking-normal text-black">
                More than just funding, we seek partners who share our passion
                for Thailand, believe in our mission, and bring fresh
                perspectives to create meaningful, lasting impact.
              </h6>
            </div>
          </div>

          {/* ฝั่งขวา */}
          <div className="w-full max-w-2xl p-4 relative flex flex-col gap-2 md:gap-[10px] h-[600px]">
            <div>
              <ImageComponent
                src="/people/6.svg"
                alt="Right Side"
                classNames="object-cover rounded-b-[20px] md:rounded-r-[20px]"
              />
            </div>
          </div>
        </div>
      </div>

      <div id="join-us" className="relative h-[1317px]">
        {/* พื้นหลังภาพ */}
        <div>
          <ImageComponent
            src="/people/7.jpg"
            alt="Temple Views"
            priority
            classNames="object-cover"
          />
        </div>
        {/* เนื้อหาแบบฟอร์ม + ข้อความ */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full px-6 sm:px-12 md:px-24 lg:px-40 xl:px-60 2xl:px-80 py-10 sm:py-16 lg:py-20 flex flex-col lg:flex-row items-start gap-10">
          {/* ด้านซ้าย: ข้อความโปรโมท */}
          <div className="w-full lg:w-1/2 text-left">
            <h2 className="font-bold text-[64px] sm:text-[48px] md:text-[64px] lg:text-[72px] xl:!text-[80px] leading-[1.1] text-primary mb-4 whitespace-nowrap">
              Let’s connect
            </h2>
            <h2 className="text-black text-[20px] sm:text-[24px] md:text-[28px] lg:!text-[38px] leading-[1.3] font-bold">
              and see if we’re the right match <br />
              to build something amazing <br />
              together.
            </h2>
          </div>

          {/* ด้านขวา: แบบฟอร์ม */}
          <div className="w-full lg:w-1/2">
            <InvestmentForm />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
