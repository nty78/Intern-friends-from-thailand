"use client";

import React from "react";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import Button from "@/shared/components/Button";
import Image from "next/image";

function Page() {
  const jobPositions = [
    "นักพัฒนาเว็บ (Web Developer)",
    "นักออกแบบ UX/UI",
    "ผู้จัดการโครงการ",
    "นักการตลาดดิจิทัล",
    "เจ้าหน้าที่บริการลูกค้า",
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
      {/* ส่วนหัว */}
      <h1 className="mt-36 mb-14 text-5xl md:text-7xl font-extrabold leading-snug m-0 font-title text-center px-4 md:px-0">
        สมัครงานกับเรา
      </h1>

      {/* ปุ่มดำ ข้อความขาว */}
      <Button
        label="ตำแหน่งที่เปิดรับ"
        size="medium"
        classNames="bg-black text-white hover:bg-gray-800 py-3 px-6 rounded-full mb-20"
        shape="pill"
        impact="bold"
        icon={<ArrowForwardIcon fontSize="medium" />}
        iconPosition="right"
        onClick={() => console.log("Button clicked!")}
      />

      {/* รูปภาพ 1 */}
      <div className="flex flex-col items-center space-y-12 w-full px-4 md:px-10">
        <div className="relative w-full max-w-6xl h-96 rounded-2xl overflow-hidden">
          <Image
            src="/test.jpg"
            alt="รูปภาพที่เกี่ยวข้อง"
            fill
            className="object-cover"
          />
        </div>

        {/* รูปภาพ 2 */}
        <div className="relative w-full max-w-md h-40 overflow-hidden rounded-2xl">
          <Image
            src="/logo_back.svg"
            alt="โลโก้สีดำ"
            fill
            className="object-contain"
          />
        </div>
      </div>

      {/* ข้อความหลังจากรูปภาพ */}
      <div className="mt-8 text-center text-3xl md:text-5xl font-bold leading-snug text-black font-title w-full max-w-6xl px-4 md:px-0 mb-8">
        <h3>เป็นสตาร์ทอัพในอุตสาหกรรมการท่องเที่ยวที่มีผู้ติดตามจากต่างชาติ</h3>
        <h3>ที่กำลังจะเดินทางมาเที่ยวประเทศไทยกว่า 500,000 คน</h3>
      </div>

      {/* ข้อความเพิ่มเติม */}
      <div className="text-center text-lg md:text-2xl font-normal leading-relaxed text-gray-700 font-title w-full max-w-6xl px-4 md:px-0 space-y-4 mb-32">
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

      {/* พื้นที่สีฟ้า */}
      <div className="w-full bg-primary py-20 px-4 md:px-32 flex flex-col items-center">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12 w-full max-w-6xl items-center">
          {/* ข้อความด้านซ้าย */}
          <div className="space-y-8">
            <h2 className="font-display font-bold text-4xl md:text-5xl leading-snug text-white">
              ตำแหน่งงานที่เปิดรับ
            </h2>
            {jobPositions.map((position, index) => (
              <button
                key={index}
                className="w-full max-w-[560px] h-14 flex items-center justify-between py-4 px-8 rounded-full bg-blue-600 text-white border-2 border-white font-semibold"
                onClick={() => console.log(`Button ${index + 1} clicked!`)}
              >
                {position}
                <ArrowForwardIcon
                  fontSize="medium"
                  style={{ color: "white" }}
                />
              </button>
            ))}
          </div>

          {/* รูปภาพด้านขวา */}
          <div className="relative w-full max-w-full xl:max-w-[560px] aspect-[4/5] rounded-2xl overflow-hidden">
            <Image
              src="/people/1.svg"
              alt="รูปภาพที่เกี่ยวข้อง"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 40vw, 40vw"
            />
          </div>
        </div>

        {/*กรอบวิธีการสมัคร*/}
        <div className="bg-white rounded-[32px] p-6 gap-2 border border-gray-300 mt-8 w-full max-w-[1116px] h-auto">
          <h3 className="text-2xl font-bold mb-2">วิธีการสมัคร</h3>
          <p
            className="font-title font-normal text-base md:text-lg leading-relaxed max-w-full"
            style={{
              letterSpacing: 0,
              // ไม่ตั้ง maxWidth แบบ fix เพื่อให้บรรทัดยืดหยุ่นตามขนาดหน้าจอ
            }}
          >
            กรุณาส่งประวัติย่อ และจดหมายแนะนำตัวมาที่{" "}
            <a
              href="mailto:work.friendsfromthailand@gmail.com"
              className="text-primary underline whitespace-nowrap"
            >
              work.friendsfromthailand@gmail.com
            </a>{" "}
            เรารอคอยที่จะได้ยินจากคุณ!
          </p>
        </div>
      </div>
    </div>
  );
}

export default Page;
