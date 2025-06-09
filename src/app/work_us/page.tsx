"use client";

import React from "react";
import Button from "@/shared/components/Button";
import Image from "next/image";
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
          <Image
            src="/images/work_with_us/Asset1.png"
            alt="ทีมงานของเรา"
            fill
            className="object-contain object-center"
          />
        </div>

        {/* Left: Text & Button */}
        <div className="order-2 xl:order-1 w-full max-w-xl flex flex-col items-center xl:items-start text-center xl:text-left space-y-8">
          <h1 className="text-[40px] sm:text-[56px] leading-tight font-bold font-title text-primary">
            Be part of
          </h1>
          <h1 className="text-[64px] sm:text-[96px] md:text-[128px] leading-tight font-bold font-aktiv text-primary">
            <span className="italic">our</span> team
          </h1>
          <h2 className="text-[32px] sm:text-[48px] md:text-[64px] leading-tight font-extrabold font-title">
            ร่วมทีมกับเรา!
          </h2>
          <Button
            label="ตำแหน่งที่เปิดรับ"
            size="medium"
            classNames="bg-black text-white hover:bg-gray-800 py-3 px-6 rounded-full"
            shape="pill"
            impact="bold"
            onClick={() => console.log("Button clicked!")}
          />
        </div>
      </section>

      <div className="w-full bg-gradient-to-b from-[#E3F2FF] to-white py-20">
        <section className="max-w-6xl mx-auto px-4 space-y-32">
          {/* 🔹 Who We Are */}
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">
            {/* รูป — ด้านบนเมื่อมือถือ */}
            <div className="order-1 md:order-2 flex justify-center">
              <Image
                src="/images/work_with_us/Asset2.png"
                alt="Rocket man"
                width={300}
                height={300}
                className="object-contain"
              />
            </div>
            {/* ข้อความชิดซ้าย */}
            <div className="order-2 md:order-1 space-y-4 text-left">
              <h2 className="text-blue-600 text-xl font-bold">เราคือใคร?</h2>
              <p className="text-gray-800 text-lg leading-relaxed">
                สตาร์ทอัพในอุตสาหกรรมการท่องเที่ยว
                ที่มีจุดมุ่งหมายอย่างชัดเจนที่จะเปลี่ยนภาพลักษณ์ของประเทศไทย
              </p>
              <h2 className="text-primary text-2xl font-bold">500,000 คน</h2>
              <p className="text-gray-700 leading-relaxed">
                เรามุ่งมั่นที่จะสร้างประสบการณ์การเดินทางที่น่าจดจำในประเทศไทยให้กับนักเดินทางชาวต่างชาติ
                ความคิดสร้างสรรค์ และนวัตกรรม
              </p>
            </div>
          </div>

          {/* 🔹 Passion Invite */}
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12">
            {/* รูป — ด้านบนเมื่อมือถือ */}
            <div className="order-1 md:order-1 flex justify-center">
              <Image
                src="/images/work_with_us/Asset3.svg"
                alt="Activity icons"
                width={320}
                height={320}
                className="object-contain"
              />
            </div>
            {/* ข้อความชิดขวา */}
            <div className="order-2 md:order-2 space-y-4 text-right">
              <h2 className="text-black text-2xl font-bold">หากคุณ</h2>
              <p className="text-gray-800 leading-relaxed">
                หลงใหลในการเดินทาง การท่องเที่ยว การทำคอนเทนต์ การเขียนบทความ
                ความคิดสร้างสรรค์ การบริการลูกค้า การขาย การตลาด เทคโนโลยี
                หรือด้านอื่นๆ
              </p>
              <h2 className="text-black text-xl font-bold">
                นี่คือโอกาสของคุณ
              </h2>
              <p className="text-gray-700 leading-relaxed">
                มาร่วมเป็นส่วนหนึ่งของการพัฒนาแพลตฟอร์มการท่องเที่ยว
                ที่ทำให้นักท่องเที่ยวต่างชาติเข้าใจและหลงรักประเทศไทย
              </p>
            </div>
          </div>
        </section>
      </div>

    {/* 🔹 Section 3: ทำไมต้องร่วมงานกับเรา */}
<section className="w-full bg-primary py-20 px-4 flex flex-col items-center">
  <div className="w-full max-w-7xl flex flex-col items-center">
    <h2 className="text-white text-3xl sm:text-4xl font-bold text-center mt-4 mb-12">
      ทำไมต้องร่วมงานกับเรา?
    </h2>

    {/* ✅ ใช้ 1 คอลัมน์เมื่อ width ≤ 1023px */}
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-x-10 gap-y-16 w-full justify-items-center">
      {[
        {
          img: "/images/work_with_us/Asset6.png",
          title: "เป็นส่วนหนึ่งของทีม",
          desc: "ที่คลั่งไคล้ในการท่องเที่ยว และพร้อมเติบโตไปด้วยกัน",
        },
        {
          img: "/images/work_with_us/Asset7.png",
          title: "ส่งเสริมการท่องเที่ยวไทย",
          desc: "สร้างศักยภาพการท่องเที่ยวไทย ให้แพร่หลายทั่วประเทศ",
        },
        {
          img: "/images/work_with_us/Asset8.png",
          title: "บรรยากาศการทํางานที่ดี",
          desc: "สร้างแรงบันดาลใจและให้โอกาสพัฒนาทักษะต่างๆ",
        },
      ].map((item, idx) => (
        <div
          key={idx}
          className="flex flex-col items-center text-center w-full max-w-[320px]"
        >
          {/* ✅ Responsive Image */}
          <div className="w-full h-auto flex items-center justify-center">
            <ImageComponent
              src={item.img}
              alt={item.title}
              classNames="w-auto max-w-[180px] sm:max-w-[200px] md:max-w-[220px] max-h-[180px] object-contain"
            />
          </div>

          {/* Text Content */}
          <p className="mt-6 text-base sm:text-lg text-white">
            <span className="text-xl sm:text-[28px] font-semibold block">
              {item.title}
            </span>
            {item.desc}
          </p>
        </div>
      ))}
    </div>
  </div>
</section>



      {/* 🔹 Section 4: Job Positions */}
      <section className="w-full bg-white py-20 px-4 flex flex-col items-center">
        <div className="w-full max-w-6xl flex flex-col items-center">
          <h2 className="font-bold text-3xl md:text-4xl text-center text-blue-600 mb-12">
            ตำแหน่งที่เปิดรับ
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full max-w-3xl px-2">
            {jobPositions.map((position, index) => (
              <button
                key={index}
                className="w-full flex items-center justify-between px-6 py-3 rounded-full border-2 border-blue-600 text-black font-semibold hover:bg-blue-50 transition"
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
          <h3 className="text-2xl sm:text-3xl md:text-4xl text-primary font-bold mb-4">
            สมัครเลย!
          </h3>
          <p className="font-title font-normal text-sm sm:text-base md:text-lg leading-relaxed">
            กรุณาส่งประวัติย่อ และจดหมายแนะนำตัวมาที่
            <br />
            <a
              href="mailto:work.friendsfromthailand@gmail.com"
              className="text-primary underline break-all"
            >
              work.friendsfromthailand@gmail.com
            </a>
            <br />
            <span className="text-xl md:text-[32px] font-bold">
              เรารอคุณอยู่ :)
            </span>
          </p>
        </div>
      </section>
    </div>
  );
}

export default Page;
