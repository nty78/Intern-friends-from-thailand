"use client";

import React from "react";
import Button from "@/shared/components/Button";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import ImageComponent from "@/shared/components/Image";

function Page() {
  const jobPositions = [
    "Content creator",
    "Marketing Content",
    "Content creator",
    "Content creator",
    "Content creato",
    "Content creator",
  ];

  return (
    <div className="flex flex-col">
      {/* 🔹 Section 1: Be Part of Our Team */}
      <section className="flex flex-col xl:flex-row items-center justify-between mt-24 mb-16 px-4 max-w-7xl mx-auto gap-8">
        {/* Right: Image (จะมาอยู่ด้านบนเมื่อหน้าจอเล็ก) */}
        <div className="relative order-1 xl:order-2 w-full sm:w-[400px] md:w-[627px] h-[500px] sm:h-[600px] md:h-[694px] rounded-2xl overflow-hidden">
          <ImageComponent
            src="/images/work_with_us/Asset1.png"
            alt="ทีมงานของเรา"
            classNames="object-contain object-center"
          />
        </div>

        {/* Left: Text & Button */}
        <div className="order-2 xl:order-1 w-full max-w-xl flex flex-col items-center xl:items-start text-center xl:text-left space-y-8">
          <h2 className="!text-[56px] sm:text-[56px] leading-none m-0 font-bold font-title text-primary">
            Be part of
          </h2>
          <h1 className="!text-[128px] sm:text-[96px] md:text-[128px] leading-none m-0 text-primary">
            <span className="italic">our</span> team
          </h1>
          <h1 className="!text-[64px] sm:text-[48px] md:text-[64px] leading-none m-0 font-extrabold">
            ร่วมทีมกับเรา!
          </h1>
          <div className="mt-10">
            <Button
              label="ตำแหน่งที่เปิดรับ"
              size="medium"
              classNames="bg-black text-white hover:bg-gray-800 py-3 px-6 rounded-full"
              shape="pill"
              impact="bold"
              onClick={() => console.log("Button clicked!")}
            />
          </div>
        </div>
      </section>

      <div className="bg-gradient-to-b from-[#BDE3FE] to-white py-20 min-h-[600px]">
        <section className="mx-auto px-4 space-y-32">
          {/* 🔹 Who We Are */}
          <div className="flex flex-col md:flex-row items-center md:px-10 xl:px-20 2xl:px-80">
            {/* รูป — อยู่บนในมือถือ */}
            <div className="order-1 md:order-2 flex justify-center mb-6 md:mb-0">
              <div className="relative w-[384px] h-[676px]">
                <ImageComponent
                  src="/images/work_with_us/Asset2.png"
                  alt="Rocket man"
                  classNames="object-contain"
                />
              </div>
            </div>

            {/* ข้อความ — อยู่ล่างในมือถือ */}
            <div className="order-2 md:order-1 space-y-4 text-left">
              <h1 className="text-primary text-xl font-bold">เราคือใคร?</h1>
              <h5 className="block w-full max-w-4xl text-black text-lg leading-relaxed !font-bold font-sans">
                สตาร์ทอัพในอุตสาหกรรมการท่องเที่ยว
                ที่มีจุดมุ่งหมายอย่างชัดเจนที่จะเปลี่ยนภาพลักษณ์ของประเทศไทย
              </h5>
              <h1 className="text-primary">500,000 คน</h1>
              <h5 className="!font-normal text-black leading-relaxed">
                <span className="text-primary">เรามุ่งมั่น</span>
                ที่จะสร้างประสบการณ์การเดินทางที่น่าจดจำในประเทศไทยให้กับนักเดินทางชาวต่างชาติ
                ความคิดสร้างสรรค์ และนวัตกรรม
              </h5>
            </div>
          </div>

          {/* 🔹 Passion Invite */}
          <div className="flex flex-col md:flex-row items-center md:px-10 xl:px-20 2xl:px-80">
            {/* รูป — อยู่บนในมือถือ */}
            <div className="order-1 flex justify-center mb-6 md:mb-0">
              <div className="relative w-[373px] h-[562px]">
                <ImageComponent
                  src="/images/work_with_us/Asset3.svg"
                  alt="Activity icons"
                  classNames="object-contain"
                />
              </div>
            </div>

            {/* ข้อความ — อยู่ล่างในมือถือ */}
            <div className="order-2 space-y-4 text-right ml-auto max-w-4xl w-full">
              <h1 className="text-black text-2xl font-bold">หากคุณ</h1>
              <h5 className="text-black leading-relaxed !font-bold font-sans">
                หลงใหลในการเดินทาง การท่องเที่ยว การทำคอนเทนต์ การเขียนบทความ
                ความคิดสร้างสรรค์ การบริการลูกค้า การขาย การตลาด เทคโนโลยี
                หรือด้านอื่นๆ
              </h5>
              <h1 className="text-xl font-bold">นี่คือโอกาสของคุณ</h1>
              <h5 className="!font-normal text-black leading-relaxed font-sans">
                มาร่วมกันสร้างความแตกต่าง พัฒนาความสามารถ
                ทําให้การท่องเที่ยวไทยเติบโตไปในทิศทางที่ดีขึ้น
                เพิ่มรายได้ให้กับคนไทยและประเทศไทย
              </h5>
            </div>
          </div>
        </section>
      </div>

      {/* 🔹 Section 3: ทำไมต้องร่วมงานกับเรา */}
      <section className="w-full bg-primary py-20 px-4 flex flex-col items-center">
        <div className="flex flex-col items-center w-full">
          <h1 className="text-white text-3xl sm:text-4xl font-bold mb-12 text-center">
            ทำไมต้องร่วมงานกับเรา?
          </h1>
          <div className="grid grid-cols-1 min-[1100px]:grid-cols-3 gap-24 text-white">
            {[
              {
                img: "/images/work_with_us/Asset6.png",
                title: "เป็นส่วนหนึ่งของทีม",
                desc: "ที่คลั่งไคล้ในการท่องเที่ยวและพร้อมเติบโตไปด้วยกัน",
              },
              {
                img: "/images/work_with_us/Asset7.png",
                title: "ส่งเสริมการท่องเที่ยวไทย",
                desc: "สร้างศักยภาพการท่องเที่ยวไทยให้แพร่หลายทั่วประเทศ",
              },
              {
                img: "/images/work_with_us/Asset8.png",
                title: "บรรยากาศการทำงานที่ดี",
                desc: "สร้างแรงบันดาลใจและให้โอกาสพัฒนาทักษะต่างๆ",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center max-w-[360px]"
              >
                <div className="relative w-[320px] h-[280px] flex items-center justify-center mb-6">
                  <ImageComponent
                    src={item.img}
                    alt={item.title}
                    classNames="w-auto max-h-full object-contain"
                  />
                </div>
                <div>
                  <h5 className="mb-2">{item.title}</h5>
                  <h6 className="leading-relaxed !font-normal text-gray-400">
                    {item.desc}
                  </h6>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🔹 Section 4: Job Positions */}
      <section className="w-full bg-white py-20 px-4 flex flex-col items-center">
        <div className="w-full max-w-6xl flex flex-col items-center">
          <h1 className="font-bold text-3xl md:text-4xl text-center text-blue-600 mb-12">
            ตำแหน่งที่เปิดรับ
          </h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-3xl px-2">
            {jobPositions.map((position, index) => (
              <button
                key={index}
                className="w-full flex items-center justify-between px-6 py-3 rounded-full border-2 border-primary text-black font-semibold hover:bg-blue-50 transition"
                onClick={() => console.log(`Button ${index + 1} clicked!`)}
              >
                <span className="text-black font-extrabold">{position}</span>
                <ArrowUpRightIcon className="w-5 h-5 text-primary" />
              </button>
            ))}
          </div>
        </div>

        {/* 🔹 สมัครเลย */}
        <div className="bg-white rounded-[24px] md:rounded-[32px] p-6 md:p-10 mt-12 w-full max-w-[1116px] text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl text-primary font-bold mb-4">
            สมัครเลย!
          </h2>
          <h6 className="font-title font-normal text-sm sm:text-base md:text-lg leading-relaxed">
            ส่งประวัติย่อและจดหมายแนะนำตัวมาที่
            <br />
            <a
              href="mailto:work.friendsfromthailand@gmail.com"
              className="text-blue-400 underline break-all italic"
            >
              work.friendsfromthailand@gmail.com
            </a>
            <br />
            <span className="text-xl md:text-[32px] font-bold">
              เรารอคุณอยู่ :)
            </span>
          </h6>
        </div>
      </section>
    </div>
  );
}

export default Page;
