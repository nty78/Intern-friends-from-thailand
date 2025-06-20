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
        const title = e.querySelector("h5");
        const subtitle = e.querySelector("p.textpointer-highlight"); // เพิ่ม class ให้ p ตัวที่อยากเปลี่ยน

        if (e.getBoundingClientRect().top <= 100) {
          if (position && i !== 0) position.classList.add("!bg-primary");
          if (title) title.classList.add("text-primary");
          if (subtitle) subtitle.classList.add("text-primary");
        } else {
          if (position && i !== 0) position.classList.remove("!bg-primary");
          if (title) title.classList.remove("text-primary");
          if (subtitle) subtitle.classList.remove("text-primary");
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
      <div className="relative w-full h-[700px] md:h-[850px] lg:h-[960px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <div className="relative w-full h-full">
            <ImageComponent
              src="/temple.jpg"
              alt="Temple Background"
              priority
              classNames="object-cover object-center w-full h-full"
            />
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-[100px] md:h-[150px] lg:h-[200px] bg-gradient-to-b from-transparent to-white z-10" />
        </div>

        {/* Content */}
        <div className="relative z-20 max-w-[900px] md:max-w-[700px] px-4 md:px-6 flex flex-col gap-6 justify-center items-center text-center">
          {/* Title + Subtitle */}
          <div className="flex flex-col gap-2 items-center text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-primary font-extrabold font-title leading-tight">
              Invest in the Future
            </h1>
            <h2 className="text-base sm:text-lg md:text-xl font-normal text-black">
              of Travel in Thailand
            </h2>
          </div>

          {/* Description Text */}
          <div className="flex flex-col items-center gap-3 mt-4">
            <h5 className="!font-normal text-base sm:text-lg md:text-xl lg:text-2xl xl:text-[32px] leading-snug text-black text-center max-w-auto mx-auto">
              “combining technology with local knowledge to provide
            </h5>
            <h5 className="!font-normal text-base sm:text-lg md:text-xl lg:text-2xl xl:text-[32px] leading-snug text-black text-center">
              tourists with a more authentic and enhanced travel experience{" "}
              <br className="hidden sm:block" />
              in Thailand.”
            </h5>
          </div>
        </div>

        <div className="absolute bottom-12 md:bottom-[80px] left-0 right-0 z-20 flex flex-col md:flex-row justify-center items-stretch md:items-center gap-2 md:gap-4 px-4">
          {[
            { label: "Our Journey", target: "our-journey" },
            { label: "Why Us?", target: "why-us" },
            { label: "Join Us", target: "join-us" },
          ].map(({ label, target }) => (
            <button
              key={target}
              onClick={() =>
                document
                  .getElementById(target)
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="flex items-center justify-center gap-2 px-4 md:px-6 py-2 bg-black text-white rounded-full shadow-md hover:bg-gray-900 transition text-sm md:text-base w-full md:w-[180px]"
            >
              <ArrowForwardIcon fontSize="small" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ส่วนกลาง - หัวข้อ */}
      <div id="our-journey" className="relative px-4">
        <div className="max-w-[90%] sm:max-w-[640px] md:max-w-[768px] lg:max-w-[1024px] xl:max-w-[1240px] mx-auto mt-24 font-display font-bold text-center flex flex-col justify-center items-center gap-2">
          <h3 className="text-3xl sm:text-4xl md:text-5xl text-black leading-tight">
            <span className="text-black">A </span>
            <span className="text-primary">Journey</span>
          </h3>
          <h2 className="text-xl sm:text-2xl md:text-3xl text-black leading-tight m-0">
            Worth Following
          </h2>
        </div>
      </div>

      {/* ส่วนไทม์ไลน์ */}
      <div
        id="scroll-point"
        className="w-full bg-white py-20 px-52 lg:px-0 flex justify-center"
      >
        <div className="w-full max-w-[1240px] relative px-4 [&>.time-line]:py-12">
          {/* เส้น timeline */}
          <div
            className="absolute w-4 bg-gray-200 z-0 
    left-6
    lg:left-1/2 lg:transform lg:-translate-x-1/2
    top-[100px] bottom-[100px]"
          >
            <div
              id="road-time-line"
              className="relative w-full bg-primary h-full"
            ></div>
          </div>

          {/* Timeline item 1 */}
          <div className="time-line flex flex-col md:flex-row items-start justify-center relative">
            {/* <div className="hidden md:flex w-1/2 justify-end pr-8 lg:hidden" /> */}
            <div
              className={`time-line-position w-[56px] h-[56px] rounded-full z-10 absolute 
                        left-4 -translate-x-1/2 
                        lg:left-1/2 lg:transform lg:-translate-x-1/2 
                        bg-blue-600`}
            />
            <div className="w-full mt-16 md:mt-0 ml-[80px] text-left lg:w-1/2 lg:ml-auto lg:pl-8">
              <h5 className="textpointer-position font-bold text-primary">
                Since 2022
              </h5>
              <p className="text-gray-600 mt-2">
                We've been creating engaging,
                <br />
                Thailand-exclusive travel content,
                <br />
                gaining popularity across multiple platforms.
              </p>
            </div>
          </div>

          {/* Timeline item 2 */}
          <div className="time-line flex flex-col md:flex-row items-start justify-center relative">
            <div className="w-full mt-16 md:mt-0 ml-[80px] lg:ml-0 text-left lg:text-right lg:w-1/2 lg:mr-auto lg:pr-8">
              <h5 className="textpointer-position text-black">In 2025,</h5>
              <p className="textpointer-highlight text-gray-600 !text-[22px] !font-bold mt-2">
                we proudly reached 500,000 followers worldwide.
              </p>

              <p className="text-gray-600 mt-2">
                Our audience values our local expertise and relies on our
                trusted recommendations. Many are repeat visitors or actively
                planning trips to Thailand.
              </p>
            </div>
            <div
              ref={timeline2Ref}
              className={`time-line-position w-[56px] h-[56px] rounded-full z-10 absolute 
                    left-4 -translate-x-1/2 
                    lg:left-1/2 lg:transform lg:-translate-x-1/2
                    ${activeTimeline === "timeline2" ? "bg-primary" : "bg-gray-300"}`}
            />
            {/* <div className="hidden md:flex w-1/2 lg:hidden" /> */}
          </div>

          {/* Timeline item 3 */}
          <div className="time-line flex flex-col md:flex-row items-start justify-center relative">
            {/* <div className="hidden md:flex w-1/2 justify-end pr-8 lg:hidden" /> */}
            <div
              ref={timeline3Ref}
              className={`time-line-position w-[56px] h-[56px] rounded-full z-10 absolute 
                    left-4 -translate-x-1/2 
                    lg:left-1/2 lg:transform lg:-translate-x-1/2 
                    ${activeTimeline === "timeline3" ? "bg-primary" : "bg-gray-300"}`}
            />
            <div className="w-full mt-16 md:mt-0 ml-[80px] text-left lg:w-1/2 lg:ml-auto lg:pl-8">
              <h5 className="textpointer-position font-bold text-xl text-gray-900">
                Now, we’re evolving into <br />
                <span className="!text-[32px]">a travel-tech startup,</span>
              </h5>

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

      {/* ส่วนคลุมทั้งหมดของฟอร์ม */}
      <div className="flex flex-col xl:flex-row max-w-7xl w-full xl:px-4 xl:py-16 mx-auto overflow-hidden relative h-auto xl:min-h-[899px] xl:mb-[100px]">
        {/* ฝั่งซ้าย: สีเทา */}
        <div className="bg-gray-200 flex flex-col justify-start items-start w-full gap-8 px-6 py-6 sm:px-8 md:px-12 xl:p-[72px]  xl:rounded-l-[40px] xl:w-[60%]">
          <h1 className="!text-gray-600 max-w-[600px] font-bold text-[36px] sm:text-[48px] md:text-[56px] xl:text-[64px] leading-tight sm:leading-[1.2] xl:leading-[72px] font-title">
            Everything starts with <span className="text-primary">a will.</span>
          </h1>

          <p className="!text-[22px] sm:text-lg font-title text-black leading-relaxed max-w-full">
            Chon, a local Thai, began learning English at a summer camp in
            Norfolk, England, in 1996. His journey continued in 2000 with an
            exchange program in Louisiana, USA. He later graduated with a degree
            in Tourism Management from an international college and earned a
            Master’s in Entrepreneurship from Mahidol University.
          </p>

          <p className="!text-[22px] sm:text-lg font-title text-black leading-relaxed max-w-full">
            With years of experience in hospitality, aviation, and business,
            Chon now leads as the dedicated Founder and CEO of Friends from
            Thailand.
          </p>

          <p className="!text-[22px] sm:text-lg font-title text-black leading-relaxed max-w-full">
            Chon is on a mission to connect international travelers with the
            real Thailand — authentic people, places, and stories. With an
            all-star team, he works nonstop to showcase the best of Thailand to
            the world
          </p>

          {/* รูปภาพจะอยู่ด้านล่างเมื่อ responsive */}
          <div className="relative w-full h-full aspect-[1/1] xl:hidden mx-auto px-4">
            <ImageComponent
              src="/people/chon.jpg"
              alt="Contact"
              classNames="object-content rounded-[20px] "
              priority
            />
            <div className="absolute bottom-8 left-6 text-white px-4 py-2 rounded">
              <h3 className="text-lg sm:text-xl leading-tight">CHON</h3>
              <h6 className="text-sm sm:text-base leading-tight">
                Founder & CEO
              </h6>
            </div>
          </div>
        </div>

        {/* เฉพาะ xl ขึ้นไปค่อยแยกรูปออกมาขวา */}
        <div className="relative w-full md:w-[40%] aspect-[1/1] flex-col overflow-hidden rounded-none xl:rounded-r-[40px] pb-0 px-0 hidden xl:flex">
          <ImageComponent
            src="/people/chon.jpg"
            alt="Contact"
            classNames="object-cover w-full h-full rounded-none xl:rounded-r-[40px]"
            priority
          />
          <div className="absolute bottom-8 left-8 text-white px-4 py-2 rounded">
            <h3 className="text-[32px] leading-tight font-bold">CHON</h3>
            <h6 className="text-lg leading-tight">Founder & CEO</h6>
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
        <div className="w-full max-w-[1280px] flex flex-col gap-8 md:gap-[48px] pt-10 md:pt-[80px] px-4 sm:px-6 md:px-[40px] pb-10 md:pb-[80px] mx-auto">
          <h1 className="w-full max-w-[1240px] !text-[64px] text-white text-center mx-auto sm:text-[32px] md:text-[48px] lg:text-[64px] leading-tight">
            Why Invest in Friends from Thailand?
          </h1>

          <div className="flex flex-col gap-8 w-full max-w-[700px] mx-auto">
            {/* ชุดที่ 1 */}
            <div className="flex items-start gap-4 md:gap-6">
              <div className="relative w-[50px] h-[44px] sm:w-[60px] sm:h-[52px]">
                <ImageComponent
                  src="/Market Demand.svg"
                  alt="Investment Icon"
                  classNames="object-contain w-full h-full"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <h5 className="!text-[32px] text-white font-title font-bold sm:text-lg md:text-2xl leading-tight">
                  Proven Market Demand
                </h5>
                <p className="!text-[19px] text-white font-body text-sm sm:text-base leading-snug max-w-[541px]">
                  Proven Market Demand – The rising number of international
                  visitors to Thailand, combined with our rapidly growing
                  audience, highlights strong demand.
                </p>
              </div>
            </div>

            {/* ชุดที่ 2 */}
            <div className="flex items-start gap-4 md:gap-6">
              <div className="relative w-[50px] h-[44px] sm:w-[60px] sm:h-[52px]">
                <ImageComponent
                  src="/Scalable Model.svg"
                  alt="Investment Icon"
                  classNames="object-contain w-full h-full"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <h5 className="!text-[32px] text-white font-title font-bold sm:text-lg md:text-2xl leading-tight max-w-[356px]">
                  Unique, Scalable Model
                </h5>
                <p className="!text-[19px] text-white font-body text-sm sm:text-base leading-snug max-w-[541px]">
                  Our deep local expertise gives us a competitive edge — not
                  just in what we offer, but in how we present it. This makes
                  our platform difficult to replicate and drives sustainable
                  growth that benefits both travelers and local communities.
                </p>
              </div>
            </div>

            {/* ชุดที่ 3 */}
            <div className="flex items-start gap-4 md:gap-6">
              <div className="relative w-[50px] h-[44px] sm:w-[60px] sm:h-[52px]">
                <ImageComponent
                  src="/Growing Revenue.svg"
                  alt="Investment Icon"
                  classNames="object-contain w-full h-full"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <h5 className="!text-[32px] text-white font-title font-bold sm:text-lg md:text-2xl leading-tight max-w-[401px]">
                  Diverse Revenue Streams
                </h5>
                <p className="!text-[19px] text-white font-body text-sm sm:text-base leading-snug max-w-[541px]">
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

        {/* กรอบขาวทั้งหมด */}
        <div className="mx-auto bg-white rounded-[30px] border border-blue-500 shadow-lg overflow-hidden md:max-w-full mb-[100px]">
          {/* ด้านใน: แบ่งซ้ายขวาบน desktop, บนล่างบน mobile */}
          <div className="flex flex-col md:flex-row-reverse">
            {/* รูปภาพ */}
            <div className="w-full md:w-1/2 relative overflow-hidden md:rounded-r-[30px] p-6 sm:p-8 md:p-0">
              <div className="w-full h-full relative aspect-[3/4] md:aspect-auto rounded-[20px] md:rounded-none overflow-hidden">
                <ImageComponent
                  src="/people/6.svg"
                  alt="Right Side"
                  classNames="object-cover"
                />
              </div>
            </div>

            {/* ข้อความ */}
            <div className="w-full md:w-1/2 p-6 sm:p-8 md:p-[48px] flex flex-col justify-center gap-6 sm:gap-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-bold font-title text-black leading-tight">
                More Than Just <br />
                Investment — <br />
                <span className="text-primary">A Shared Vision</span>
              </h2>

              <p className="!text-[24px] text-sm sm:text-base !font-bold text-black leading-relaxed">
                We don’t focus on your money—we focus on your vision,
                commitment, and love for Thailand.
              </p>

              <p className="!text-[24px] text-sm sm:text-base font-normal text-black leading-relaxed">
                More than just funding, we seek partners who share our passion
                for Thailand, believe in our mission, and bring fresh
                perspectives to create meaningful, lasting impact.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div id="join-us" className="w-full bg-white relative">
        {/* รูป background สำหรับ desktop */}
        <div className="hidden lg:block absolute inset-0 z-0">
          <ImageComponent
            src="/people/7.jpg"
            alt="Temple Views"
            priority
            classNames="object-cover w-full h-full"
          />
        </div>

        {/* ส่วนรูป + ข้อความซ้อน (เฉพาะตอน responsive) */}
        <div className="relative w-full lg:hidden">
          <div className="max-w-full h-[529px] relative">
            <ImageComponent
              src="/people/7.jpg"
              alt="Temple Views"
              priority
              classNames="object-cover w-full h-full"
            />
          </div>

          {/* ข้อความซ้อนบนรูป */}
          <div className="absolute inset-0 flex flex-col justify-start items-start text-left px-6 sm:px-12 py-6 sm:py-12">
            <h1 className="text-[32px] sm:text-[40px] text-primary font-bold drop-shadow-lg">
              Let’s connect
            </h1>
            <h4 className="text-black !font-normal text-[18px] sm:text-[20px] mt-2 drop-shadow-lg">
              and see if we’re the right match <br />
              to build something amazing together.
            </h4>
          </div>
        </div>

        {/* Desktop layout */}
        <div className="hidden lg:flex relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-8 md:px-16 lg:px-24 py-16 gap-10">
          {/* ด้านซ้าย: ข้อความ */}
          <div className="w-1/2 text-left z-10">
            <h1 className="text-[64px] xl:text-[72px] leading-[1.1] text-primary mb-4">
              Let’s connect
            </h1>
            <h4 className="text-black text-[28px] xl:text-[32px] leading-[1.4]">
              and see if we’re the right match <br />
              to build something amazing together.
            </h4>
          </div>

          {/* ด้านขวา: Form */}
          <div className="w-1/2 z-10">
            <InvestmentForm />
          </div>
        </div>

        {/* ส่วนของฟอร์ม สำหรับ mobile */}
        <div className="lg:hidden w-full bg-white flex justify-center px-4 sm:px-8 md:px-16 py-16">
          <div className="w-full max-w-xl">
            <InvestmentForm />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
