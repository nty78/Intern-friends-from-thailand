"use client";

import React from "react";
import Button from "@/shared/components/Button";
import ContactForm from "@/shared/components/Contact_from";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";

function Page() {
  const imageContact = {
    img: "/people/3.jpg",
    headContact: "ไม่ต้องห่วง เราได้เตรียมเครื่องมือให้คุณ พร้อมแล้ว และหากคุณยังไม่มีไอเดีย เราจะช่วยให้ไอเดียคุณเอง",
    supContact: "เพียงแค่คุณ พูดภาษาต่างประเทศได้ ชอบแชร์มุมมอง และ ประสบการณ์ต่างๆ ให้ผู้คน"
  };

  // const icon = (
  //   <div className="flex items-center justify-center w-10 h-10 bg-black rounded-full relative translate-x-6">
  //     <svg
  //       xmlns="http://www.w3.org/2000/svg"
  //       width="20"
  //       height="20"
  //       viewBox="0 0 24 24"
  //       fill="none"
  //     >
  //       <path
  //         d="M7.146 7.146a.75.75 0 0 1 1.061 0l8.5 8.5a.75.75 0 1 1-1.06 1.061l-8.5-8.5a.75.75 0 0 1 0-1.06z"
  //         fill="#ffffff"
  //       />
  //       <path
  //         d="M16.177 6.427a.75.75 0 0 1 .75.75v9a.75.75 0 0 1-.75.75h-9a.75.75 0 0 1 0-1.5h8.25v-8.25a.75.75 0 0 1 .75-.75z"
  //         fill="#ffffff"
  //       />
  //     </svg>
  //   </div>
  // );

  return (
    <div className="flex flex-col items-center w-full">
      {/* Header Section */}
      <div
        className="relative flex flex-col items-center justify-center w-full bg-cover bg-center bg-no-repeat text-center text-white py-20 md:py-28"
        style={{ backgroundImage: "url('/people/1.svg')", minHeight: "500px" }}
      >
        <div className="absolute inset-0 bg-black/40 z-10"></div>

        <div className="relative z-20 flex flex-col items-center gap-8 md:gap-16 px-4 md:px-0">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-none font-title">
            แบ่งปันประสบการณ์ของคุณกับเรา
          </h1>
          <h4 className="text-base md:text-lg font-normal text-white max-w-[90%] md:max-w-[634px]">
            สามารถสร้างรายได้มากกว่า 60,000 บาทต่อเดือน
          </h4>

          {/* ปุ่มน้ำเงิน ข้อความขาว */}
          <Button
            label="สมัครเลย"
            size="medium"
            classNames="bg-black text-white hover:bg-gray-800 pr-0 flex items-center gap-[24px]"
            shape="pill"
            impact="bold"
            icon={
              <span className="flex items-center justify-center w-[40px] h-[40px] bg-black rounded-full">
                <ArrowUpRightIcon className="h-6 w-6" />
              </span>
            }
            iconPosition="right"
            onClick={() => console.log("Button clicked!")}
          />
        </div>
      </div>

      {/* Experience Section */}
      <div className="flex flex-col md:flex-row w-full max-w-[1920px] h-auto md:h-[629px] gap-4 md:gap-10 px-6 md:px-20 lg:px-32 py-12 md:py-24 bg-white rounded-t-[64px]">
        <div className=" p-6 md:p-12 bg-white">
          <h3 className="w-full h-auto md:h-[82px] font-bold text-primary text-4xl md:text-6xl mb-4 md:mb-6">
            EXPERIENCE
          </h3>
          <h3 className="text-base md:text-lg text-black">คืออะไร?</h3>
        </div>
        <div className=" p-6 md:p-12 bg-white ">
          <h3 className="font-title font-normal text-lg md:text-2xl leading-snug mb-4 md:mb-6">
            ประสบการณ์ (Experience) คือ
            สิ่งที่คุณสร้างขึ้นเพื่อให้นักท่องเที่ยวมีประสบการณ์ที่ดีขึ้นเมื่อมาเยือนประเทศไทย
            ไม่ว่าจะเป็นการพาทัวร์ในตลาดท้องถิ่น การสอนโยคะในสวนสาธารณะ
            หรือกิจกรรมอื่น ๆ ที่น่าสนใจ
          </h3>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="flex flex-col md:flex-row w-full bg-primary py-10 md:py-20 px-6 md:px-32">
        <div className="hidden md:block items-center justify-center mx-auto">
          <ContactForm data={imageContact} />
        </div>

        <div className="block md:hidden px-4 ">

          {/* ปุ่มน้ำเงิน ข้อความขาว */}
          <Button
            label="สมัครเลย "
            size="medium"
            classNames="bg-white text-primary !hover:bg-back pr-0 flex items-center "
            shape="pill"
            tone="light"
            impact="outlined"
            icon={
              <span className="flex items-center justify-center w-[40px] h-[40px] bg-black rounded-full">
                <ArrowUpRightIcon className="h-6 w-6" />
              </span>
            }
            iconPosition="right"
            onClick={() => console.log("Button clicked!")}
          />
        </div>
      </div>
    </div>
  );
}

export default Page;
