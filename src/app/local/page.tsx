"use client";

import React from "react";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";
import Button from "@/shared/components/Button";
import SwiperComponent from "@/shared/components/Swiper";
import { SwiperOptions } from "swiper/types";
import { Autoplay} from "swiper/modules";
import ContactForm from "@/shared/components/Contact_from";
import Image from "next/image";

function Page() {
    const imageContact = {
      img:"/people/2.svg",
      headContact:"ไม่ต้องห่วง เราได้เตรียมเครื่องมือให้คุณ พร้อมแล้ว และหากคุณยังไม่มีไอเดีย เราจะช่วยให้ไอเดียคุณเอง",
      supContact:"เพียงแค่คุณ พูดภาษาต่างประเทศได้ ชอบแชร์มุมมอง และ ประสบการณ์ต่างๆ ให้ผู้คน"
    };
    
  const configPreview: SwiperOptions = {
    slidesPerView: "auto",
    spaceBetween: 15,
    loop: true,
    centeredSlides: true,
    pagination: {
      clickable: true,
    },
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
    {
      url: "https://images.unsplash.com/photo-1746555702228-5c4f5436d4b7?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },

    {
      url: "https://images.unsplash.com/photo-1747110325205-cb454d10ad1c?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      url: "https://images.unsplash.com/photo-1745679519301-4d612cdea170?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      url: "https://images.unsplash.com/photo-1747002723627-64bd22456217?q=80&w=1970&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      url: "https://images.unsplash.com/photo-1747002723627-64bd22456217?q=80&w=1970&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      url: "https://images.unsplash.com/photo-1746555702228-5c4f5436d4b7?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },

    {
      url: "https://images.unsplash.com/photo-1747110325205-cb454d10ad1c?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      url: "https://images.unsplash.com/photo-1745679519301-4d612cdea170?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      url: "https://images.unsplash.com/photo-1747002723627-64bd22456217?q=80&w=1970&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      url: "https://images.unsplash.com/photo-1747002723627-64bd22456217?q=80&w=1970&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white">
      <>
        {/* ส่วนหัว */}
        <h1 className="mt-[144px] text-[80px] font-extrabold leading-none m-0 font-title">
          สมัครเป็น Local Guide กับเรา
        </h1>

        {/* ประโยคต่อจากหัวข้อ */}
        <p className=" mt-[32px] mb-[32px] w-[634px] h-[112px] font-normal text-center leading-[100%] tracking-[0] text-gray-700">
          นำเที่ยว ช่างภาพ ขับรถรับส่ง <br />
          และหลากหลายความสามารถที่คุณสามารถมอบให้นักท่องเที่ยวได้
        </p>

        {/* ปุ่มสมัคร */}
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
          onClick={() => console.log("Button clicked!")}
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
              src={item.url}
              alt={i.toString()}
              className="object-cover"
              loading="lazy"
            />
          </div>
        ))}
        config={configPreview}
      />

      <div className="p-16 max-w-screen-2xl mx-auto bg-white">
        <h1 className="text-[80px] font-extrabold leading-none text-center font-title">
          โอกาสสร้างรายได้กว่า 45,000 ต่อเดือน
        </h1>

        <h3 className="mt-4 font-normal text-center leading-[100%] text-primary">
          งานอิสระ งานเสริม งานประจำ เป็นนายตัวเอง พร้อมประกันฟรีและสิทธิเงินกู้
        </h3>
      </div>

      {/* Section - ทักษะที่สามารถทำได้ */}
      <div className="w-full bg-white rounded-t-[64px] mt-[48px]">
        <div className="w-[1360px] h-[829px] gap-[32px] pt-[64px] pb-[64px] rounded-[64px] bg-gray-200 mx-auto mb-[120px]">
          <h3 className="w-[990px] h-[41px] font-title font-bold leading-[100%] tracking-[0px] text-center text-black mx-auto">
            กับทักษะเหล่านี้
          </h3>

          {/* กล่อง 6 อัน */}
          <div className="flex flex-wrap justify-center gap-[32px] mt-16">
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
                className="relative w-[384px] h-[298px] gap-[16px] pt-[32px] pr-[24px] pb-[32px] pl-[24px] rounded-[24px] bg-white shadow-lg"
              >
                <Image
                  src={`/icons/glob.svg`}
                  alt={title}
                  className="absolute rounded-full object-cover w-[74.33px] h-[74.32px] top-[10.84px] left-[10.84px]"
                />
                <h4 className="w-[336px] h-[58px] mt-[96px] text-left text-black font-bold">
                  {title}
                </h4>
                <p className="w-[336px] h-[48px] mt-[16px] text-left text-gray-500 font-normal">
                  Description for {title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact Form Section */}
      <div className="w-full bg-primary py-10 md:py-20 px-6 md:px-32">
        <ContactForm data={imageContact} />
      </div>
      </div>
  );
}

export default Page;
