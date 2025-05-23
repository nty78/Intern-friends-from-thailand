"use client";

import React, { useState } from "react";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import Button from "@/shared/components/Button";
import SwiperComponent from "@/shared/components/Swiper";
import { SwiperOptions } from "swiper/types";
import { Autoplay } from "swiper/modules";
import ContactForm from "@/shared/components/Contact_from";
import Image from "next/image";

function Page() {
  const [showPopup, setShowPopup] = useState(false);

  const openPopup = () => setShowPopup(true);
  const closePopup = () => setShowPopup(false);

  const imageContact = {
    img: "/people/2.svg",
    headContact:
      "ไม่ต้องห่วง เราได้เตรียมเครื่องมือให้คุณ พร้อมแล้ว และหากคุณยังไม่มีไอเดีย เราจะช่วยให้ไอเดียคุณเอง",
    supContact:
      "เพียงแค่คุณ พูดภาษาต่างประเทศได้ ชอบแชร์มุมมอง และ ประสบการณ์ต่างๆ ให้ผู้คน",
  };

  const configPreview: SwiperOptions = {
    slidesPerView: "auto",
    spaceBetween: 15,
    loop: true,
    centeredSlides: true,
    pagination: { clickable: true },
    modules: [Autoplay],
    autoHeight: false,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    simulateTouch: false,
    allowTouchMove: false,
  };

  const data = [
    "https://images.unsplash.com/photo-1746555702228-5c4f5436d4b7?...",
    "https://images.unsplash.com/photo-1747110325205-cb454d10ad1c?...",
     "https://images.unsplash.com/photo-1746555702228-5c4f5436d4b7?...",
    "https://images.unsplash.com/photo-1747110325205-cb454d10ad1c?...",
     "https://images.unsplash.com/photo-1746555702228-5c4f5436d4b7?...",
    "https://images.unsplash.com/photo-1747110325205-cb454d10ad1c?...",
    "https://images.unsplash.com/photo-1746555702228-5c4f5436d4b7?...",
    "https://images.unsplash.com/photo-1747110325205-cb454d10ad1c?...",
     "https://images.unsplash.com/photo-1746555702228-5c4f5436d4b7?...",
    "https://images.unsplash.com/photo-1747110325205-cb454d10ad1c?...",
     "https://images.unsplash.com/photo-1746555702228-5c4f5436d4b7?...",
    "https://images.unsplash.com/photo-1747110325205-cb454d10ad1c?...",
    
    // ย่อรูปทั้งหมดไว้เพื่อประหยัดพื้นที่
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
      {/* Header Section */}
      <>
        <h1 className="mt-[144px] text-[80px] font-extrabold leading-none font-title">
          สมัครเป็น Local Guide กับเรา
        </h1>
        <p className="mt-[32px] mb-[32px] w-[634px] text-center text-gray-700 leading-[100%]">
          นำเที่ยว ช่างภาพ ขับรถรับส่ง <br />
          และหลากหลายความสามารถที่คุณสามารถมอบให้นักท่องเที่ยวได้
        </p>

        <Button
          label="สมัครเลย"
          size="medium"
          classNames="bg-black text-white hover:bg-gray-800 pr-0 flex items-center gap-[24px] rounded-full py-3 px-6"
          shape="pill"
          impact="bold"
          icon={
            <span className="flex items-center justify-center w-[40px] h-[40px] bg-black rounded-full">
              <ArrowUpRightIcon className="h-6 w-6 text-white" />
            </span>
          }
          iconPosition="right"
          onClick={openPopup}
        />
      </>

      {/* Swiper */}
      <SwiperComponent
        className="w-full mt-[64px] [&_.swiper-slide]:!w-80"
        slides={data.map((item, i) => (
          <div
            key={i}
            className="relative h-[450px] overflow-hidden rounded-2xl"
          >
            <Image
              src={item}
              alt={`slide-${i}`}
              fill
              className="object-cover"
              loading="lazy"
            />
          </div>
        ))}
        config={configPreview}
      />

      {/* รายได้ Section */}
      <div className="p-16 max-w-screen-2xl mx-auto bg-white">
        <h1 className="text-[80px] font-extrabold leading-none text-center font-title">
          โอกาสสร้างรายได้กว่า 45,000 ต่อเดือน
        </h1>
        <h3 className="mt-4 font-normal text-center leading-[100%] text-primary">
          งานอิสระ งานเสริม งานประจำ เป็นนายตัวเอง พร้อมประกันฟรีและสิทธิเงินกู้
        </h3>
      </div>

      {/* Skills Section */}
      <div className="max-w-[1360px] bg-gray-200 rounded-[64px] mx-auto p-8 md:p-16 mb-[120px]">
        <h3 className="text-center font-title font-bold text-black text-3xl md:text-[32px]">
          กับทักษะเหล่านี้
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-16">
          {[
            "Professional Tour Guide (ไกด์นำเที่ยว)",
            "Travel Buddy (เพื่อนพาเที่ยว)",
            "Driver (คนขับรถ)",
            "Photography (ช่างภาพ)",
            "Interpreters (ล่ามแปลภาษา)",
            "อื่นๆ",
          ].map((title, index) => (
            <div
              key={index}
              className="relative bg-white rounded-[24px] shadow-lg p-8"
            >
              <Image
                src="/icons/glob.svg"
                alt={title}
                width={74}
                height={74}
                className="absolute top-4 left-4 rounded-full object-cover"
              />
              <h4 className="mt-20 text-black font-bold text-xl">{title}</h4>
              <p className="mt-4 text-gray-500 text-base">
                Description for {title}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Contact Form - ตรง Section เดิมก็ยังคงไว้ */}
      <div className="w-full bg-primary py-10 md:py-20 px-6 lg:px-32">
        <ContactForm data={imageContact} />
      </div>

      {/* Modal Popup */}
      {showPopup && (
        <div
          className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={closePopup}
        >
          <div
            className="bg-white rounded-[40px] max-w-[1200px] w-full max-h-[90vh] overflow-auto"
            onClick={(e) => e.stopPropagation()} // ป้องกัน modal ปิดถ้าคลิกภายใน
          >
            <ContactForm data={imageContact} />
          </div>
        </div>
      )}
    </div>
  );
}

export default Page;
