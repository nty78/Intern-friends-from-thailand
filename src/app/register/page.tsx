"use client";

import React from "react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Button from "@/shared/components/Button";
import Image from "next/image";

function Page() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white space-y-[56px]">
      {/* ส่วนหัว */}
      <h1 className="mt-[144px] mb-[56px] text-[80px] font-extrabold leading-none m-0 font-title text-center px-4 md:px-0">
        สมัครงานกับเรา
      </h1>

      {/* ปุ่มดำ ข้อความขาว */}
      <Button
        label="ตำแหน่งที่เปิดรับ"
        size="medium"
        classNames="bg-black text-white hover:bg-gray-800 py-[12px] px-[24px] rounded-full"
        shape="pill"
        impact="bold"
        icon={<ArrowForwardIcon fontSize="medium" />}
        iconPosition="right"
        onClick={() => console.log("Button clicked!")}
      />

      {/* Container สำหรับรูปภาพ */}
      <div className="flex flex-col items-center space-y-[48px] w-full px-4 md:px-0">
        {/* รูปภาพ 1 */}
        <Image
          src="/test.jpg"
          alt="รูปภาพที่เกี่ยวข้อง"
          className="w-full max-w-[1814.63px] h-auto rounded-[32px] object-cover"
        />

        {/* รูปภาพ 2 */}
        <Image
          src="/logo_back.svg"
          alt="โลโก้สีดำ"
          className="w-full max-w-[880px] h-auto object-contain"
        />
      </div>

      {/* ข้อความหลังจากรูปภาพ */}
      <div className="mt-[34px] text-center text-[36px] md:text-[48px] font-bold leading-[100%] text-black font-title w-full max-w-[1232px] px-4 md:px-0 mb-[32px]">
        <h3>เป็นสตาร์ทอัพในอุตสาหกรรมการท่องเที่ยวที่มีผู้ติดตามจากต่างชาติ</h3>
        <h3>ที่กำลังจะเดินทางมาเที่ยวประเทศไทยกว่า 500,000 คน</h3>
      </div>

      {/* ข้อความเพิ่มเติม */}
      <div className="mt-[32px] mb-[120px] text-center text-[18px] md:text-[24px] font-normal leading-[150%] text-gray-700 font-title w-full max-w-[1232px] px-4 md:px-0 space-y-[8px]">
        <p>
          เรามุ่งมั่นที่จะสร้างประสบการณ์การเดินทางที่น่าจดจำในประเทศไทยโดยเชื่อในทีมงานที่มีความหลงใหลและความคิดสร้างสรรค์
        </p>
        <p>
          และนวัตกรรมและเรากำลังมองหาผู้ที่มีความสามารถและวิสัยทัศน์เดียวกันกับเรา
          ไม่ว่าคุณจะหลงใหลในด้านการกิน
        </p>
        <p>
          การท่องเที่ยว การทำคอนเทนต์ การเขียนบทความ การบริการลูกค้า การขาย
          การตลาด เทคโนโลยี หรือด้านอื่นๆ เรามีโอกาส
        </p>
        <p>
          สำหรับผู้ที่ต้องการสร้างความแตกต่าง พัฒนาตัวเอง
          และร่วมมือกันทำให้การท่องเที่ยวในไทยเติบโตไปในทิศทางที่ดีขึ้น
        </p>
        <p>เพื่อเพิ่มรายได้ให้กับคนไทยและประเทศไทย</p>
      </div>

      {/* กรอบ 4 เหลี่ยม พร้อมข้อความ */}
      <div className="px-4 md:px-14 lg:px-60 w-full max-w-[1232px] bg-[#EDF4FA] border border-gray-300 rounded-[40px] flex flex-col items-center justify-center space-y-[32px] py-[64px] mb-[120px]">
        <h1 className="text-center w-full max-w-[846px] font-display font-bold text-[32px] md:text-[48px] leading-[100%] tracking-[0%] text-blue-600">
          ทำไมต้องมาร่วมงานกับเรา?
        </h1>
        <ul className="text-[16px] w-full text-gray-700 space-y-[8px] list-disc px-8 md:px-20">
          <li>
            เป็นส่วนหนึ่งของทีมที่มีความคลั่งไคล้ในการท่องเที่ยวและพร้อมเติบโตไปด้วยกัน
          </li>
          <li>
            มีโอกาสช่วยส่งเสริม
            และสร้างศักยภาพการท่องเที่ยวไทยให้แพร่หลายทั่วประเทศ
          </li>
          <li>
            สภาพแวดล้อมการทำงานที่สร้างแรงบันดาลใจและให้โอกาสพัฒนาทักษะต่างๆ
          </li>
        </ul>
      </div>

      {/* พื้นที่สีฟ้า */}
      <div className="w-full bg-primary py-[80px] px-4 md:px-32 flex flex-col items-center">
        <div className="w-full max-w-[1280px] flex flex-col xl:flex-row gap-[32px] px-4 md:px-[48px] mb-[32px]">
          {/* ตำแหน่งงานที่เปิดรับ */}
          <div className="w-full md:w-fit space-y-8">
            <h2 className="font-display font-bold text-[36px] md:text-[48px] leading-[100%] tracking-[0%] text-white">
              ตำแหน่งงานที่เปิดรับ
            </h2>
            {[...Array(5)].map((_, index) => (
              <button
                key={index}
                className="w-full md:w-[560px] h-[60px] flex items-center justify-between py-[16px] px-[32px] rounded-[90px] bg-blue-600 text-white border-2 border-white font-semibold mb-[16px]"
                onClick={() => console.log(`Button ${index + 1} clicked!`)}
              >
                ตำแหน่งที่เปิดรับ {index + 1}
                <ArrowForwardIcon
                  fontSize="medium"
                  style={{ color: "white" }}
                />
              </button>
            ))}
          </div>

          {/* รูปภาพด้านขวา */}
          <div className="w-full xl:w-[40%] ">
            <Image
              src="/people/1.svg"
              alt="รูปภาพที่เกี่ยวข้อง"
              className="w-full h-auto rounded-[32px] object-cover flex-none"
            />
          </div>
        </div>

        {/* กรอบ 4 เหลี่ยม พร้อมข้อความ */}
        <div className="w-[1116px] h-auto bg-[#EDF4FA] border border-gray-300 rounded-[32px] flex flex-col items-start gap-2 p-6 mb-[88px]">
          <h2 className="font-display font-bold text-[32px] md:text-[48px] leading-[100%] tracking-[0%] text-black px-4 md:px-10">
            วิธีกาารสมัคร
          </h2>
          <ul className="text-[16px] text-black space-y-2 list-disc px-4 md:px-10">
            <h6>
              กรุณาส่งประวัติย่อ และจดหมายแนะนำตัวมาที่{" "}
              <span className="underline text-primary">
                work.friendsfromthailand@gmail.com
              </span>{" "}
              เรารอคอยที่จะได้ยินจากคุณ!
            </h6>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Page;
