"use client";
import React, { useImperativeHandle, forwardRef, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Swiper as SwiperClass } from "swiper";
import { SwiperEvents, SwiperOptions } from "swiper/types";

type SwiperComponentProps = {
  className?: string | string[];
  config?: SwiperOptions;
  slides?: React.ReactNode[];
  load?: boolean;
  events?: Partial<SwiperEvents>;
  onSwiper?: (swiper: SwiperClass) => void;
};

export type SwiperComponentRef = {
  swiper?: SwiperClass | null;
};

const SwiperComponent = forwardRef<SwiperComponentRef, SwiperComponentProps>(
  ({ className = "", config = {}, slides = [], load = false, events = {}, onSwiper }, ref) => {
    const swiperRef = useRef<SwiperClass | null>(null);

    const mapSwiperEventsToProps = (events: Partial<SwiperEvents>) => {
      const mapped: Record<string, unknown> = {};

      for (const key in events) {
        const value = events[key as keyof SwiperEvents];
        if (typeof value === "function") {
          const reactEventKey = "on" + key.charAt(0).toUpperCase() + key.slice(1);
          mapped[reactEventKey] = value;
        }
      }

      return mapped;
    };

    useImperativeHandle(ref, () => ({
      swiper: swiperRef.current,
    }));

    return (
      <div className={`${className} swiper-custom`}>
        <Swiper
          {...config}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
            if (typeof onSwiper === "function") {
              onSwiper(swiper);
            }
          }}
          {...mapSwiperEventsToProps(events)}>
          {slides.map((slideContent, index) => (
            <SwiperSlide key={index}>
              {slideContent}
              {load && <div className="swiper-lazy-preloader swiper-lazy-preloader-white"></div>}
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    );
  }
);

SwiperComponent.displayName = "SwiperComponent";

export default SwiperComponent;
