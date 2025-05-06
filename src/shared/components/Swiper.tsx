"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { SwiperOptions } from "swiper/types";

type SwiperComponentProps = {
  className?: string | string[];
  config?: SwiperOptions;
  slides?: React.ReactNode[];
  load?: boolean;
  prevElclassName?: string;
  nextElclassName?: string;
};

function SwiperComponent({
  className = "",
  config = {},
  slides = [],
  load = false,
  prevElclassName = "",
  nextElclassName = "",
}: SwiperComponentProps) {
  return (
    <div className={`${className} swiper-custom`}>
      <Swiper {...config}>
        {slides.map((slideContent, index) => (
          <SwiperSlide key={index}>
            {slideContent}
            {load && <div className="swiper-lazy-preloader swiper-lazy-preloader-white"></div>}
          </SwiperSlide>
        ))}
      </Swiper>
      {/* <div className={`${nextElclassName} swiper-button-next`}></div>
      <div className={`${prevElclassName} swiper-button-prev`}></div> */}
    </div>
  );
}

export default SwiperComponent;
