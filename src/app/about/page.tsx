"use client";

import React from "react";
import Image from "next/image";

function Page() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
      {/* รูปภาพ 1 */}
      <div className="flex flex-col items-center space-y-12 w-full px-4 md:px-10">
        <div className="relative w-full max-w-[1814px] aspect-[1814/763] rounded-[40px] overflow-hidden">
          <Image
            src="/people/4.svg"
            alt="รูปภาพที่เกี่ยวข้อง"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 60vw, 1814px"
            priority
          />
        </div>

        {/* รูปภาพ 2 */}
        <div className="relative w-full max-w-[1232px] aspect-[1232/104] overflow-hidden rounded-2xl">
          <Image
            src="/logo_back.svg"
            alt="โลโก้สีดำ"
            fill
            className="object-contain"
            priority
          />
        </div>
      </div>

      {/* ข้อความหลังจากรูปภาพ */}
      <div className="mt-8 mb-20 text-center text-2xl md:text-5xl font-bold leading-snug text-black font-title w-full max-w-6xl px-4 md:px-0">
        <h3>
          We want Thailand to be the No. 1 travel destination in the world,
        </h3>
        <h3>creating unforgettable experiences for every visitor.</h3>
      </div>

      {/* ข้อความเพิ่มเติม */}
      <div className="flex flex-col gap-8 text-center text-lg md:text-2xl font-normal leading-relaxed text-black bg-gray-200 font-title w-full max-w-[1232px] pt-16 pr-10 pb-16 pl-10 rounded-[40px] mb-32">
        <h2 className="w-full max-w-[1152px] h-[67px] font-display font-bold text-[40px] md:text-[56px] leading-[100%] tracking-[0px] text-left text-primary">
          Our Goals
        </h2>
        <div className="w-full max-w-[1152px] h-auto font-title font-medium text-[20px] md:text-[28px] leading-[100%] tracking-[0px] text-left">
          <ul className="list-disc list-inside space-y-6 md:space-y-8 text-left">
            <li>
              Offer valuable travel information and recommendations, ensuring
              that tourists from all over the world have the best possible
              experience in Thailand.
            </li>
            <li>
              Provide opportunities for Thai people across all regions-both in
              big cities and small towns-to participate in welcoming tourists
              with warmth, honesty, and sincerity.
            </li>
          </ul>
        </div>
      </div>

      {/* พื้นที่สีเทา */}
      <div className="w-full bg-gray-100 py-20 px-4 md:px-16 lg:px-32 flex flex-col items-center">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 w-full max-w-6xl items-center">
          {/* ฝั่งซ้าย: รูปภาพ */}
          <div className="relative w-full max-w-[553px] aspect-[553/668.2] rounded-2xl overflow-hidden mx-auto">
            <Image
              src="/people/5.svg"
              alt="ภาพหลัก"
              fill
              className="object-cover rounded-2xl"
            />
          </div>

          {/* ฝั่งขวา: ข้อความและรูปภาพแนวนอน */}
          <div className="relative space-y-6 sm:space-y-8 px-4 md:px-0 max-w-[647px]">
            <div className="flex items-center gap-6 flex-wrap sm:flex-nowrap">
              {/* กล่องข้อความ 3 บรรทัด */}
              <div className="font-display font-bold text-3xl sm:text-4xl md:text-5xl leading-snug text-primary space-y-1">
                <div>Everything</div>
                <div>starts</div>
                <div>with a will!</div>
              </div>

              {/* รูปภาพข้างข้อความ */}
              <div className="relative w-[120px] h-[90px] sm:w-[160px] sm:h-[120px] md:w-[200px] md:h-[150px]">
                <Image
                  src="/arrow.svg"
                  alt="ภาพประกอบ"
                  fill
                  className="object-contain"
                />
              </div>
            </div>

            {/* ข้อความย่อหน้าแรก */}
            <p className="max-w-[731px] font-title text-base sm:text-lg md:text-xl text-back leading-relaxed">
              Took an English summer camp in Norfolk, England and was an
              exchange student in Louisiana, USA. Graduated in Tourism
              Management, worked in the hotel industry, and served as a flight
              attendant for Thai Airways. Also opened We Bangkok Hostel and
              published the Thailandin1 guidebook. Now, I devote my life to
              providing everything you need to make your trip to Thailand even
              better.
            </p>

            {/* ข้อความย่อหน้าสอง */}
            <p className="max-w-[731px] font-title text-base sm:text-lg md:text-xl text-back leading-relaxed">
              If you have any suggestions on how we can make Friends from
              Thailand even better, feel free to email me personally!
              <a
                href="mailto:chonfromthailand@gmail.com"
                className="text-blue-600 underline block mt-1"
              >
                chonfromthailand@gmail.com
              </a>
            </p>

            {/* ชื่อผู้ก่อตั้ง */}
            <h1 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl leading-snug mt-6">
              CHON
            </h1>

            {/* ตำแหน่ง */}
            <h5 className="font-title font-bold text-base sm:text-lg md:text-xl text-back leading-snug">
              Your best friends from Thailand, founder and CEO.
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page;
