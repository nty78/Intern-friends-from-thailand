"use client";
import React from "react";
import BlogCard from "@/shared/components/BlogCard";
import HeaderSections from "@/shared/components/HeaderSections";
import Search from "@/shared/components/Search";
import Banner from "@/shared/components/Banner";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { SwiperOptions } from "swiper/types";
import SwiperComponent from "@/shared/components/Swiper";
import Button from "@/shared/components/Button";

function page() {
  const configPreview = {
    slidesPerView: 1,
    spaceBetween: 15,
    loop: true,
    pagination: {
      clickable: true,
    },
    navigation: true,
    // navigation: {
    //   prevEl: ".swiper-button-prev", // ชี้ไปยังปุ่มที่เราสร้างเอง
    //   nextEl: ".swiper-button-next",
    // },
    modules: [Autoplay, Pagination, Navigation],
    lazy: {
      loadPrevNext: true,
    },
    autoHeight: false,
    autoplay: {
      delay: 8000,
      disableOnInteraction: false,
    },
  } as SwiperOptions;

  const configChip = {
    slidesPerView: "auto",
    spaceBetween: 15,
    autoHeight: false,
    lazy: {
      loadPrevNext: false,
    },
    // navigation: true,
    // navigation: {
    //   prevEl: ".swiper-button-prev2", // ชี้ไปยังปุ่มที่เราสร้างเอง
    //   nextEl: ".swiper-button-next2",
    // },
    // modules: [Navigation],
    // breakpoints: {
    //   1024: {
    //     slidesPerView: 6,
    //     spaceBetween: 15,
    //   },
    // },
  } as SwiperOptions;

  const data: any[] = [
    {
      url: "https://i.pinimg.com/474x/9b/aa/c0/9baac0a0297414a73189675fd8db448f.jpg",
      title: "The White Lotus Season 1: Explaining Every Wellness Buzzword on the Show So Far",
      description: "We're at a full-blown wellness resort this time around, and there are a few terms to know.",
      date: "Mar 29, 2025",
    },
    {
      url: "https://s3-alpha-sig.figma.com/img/4a30/1254/0b9f66b88591a125796d1a77e275be3c?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=fyHXEOCj6hmTfYxkUUV~An06Ywvx0tvl1McU-KShNSnWg1~hOAeN1j9~kJFXeyTzuMsrt7hxXpJKSzu3Ia5RB9BPm5HKPEhARoMOlOmn-HVAjGZ4DgWrGN5MKhtYLYhvCBrcWTkYW99uBk85A2BHLzlKnpgAszfiTtozUAb7BWLZKxNtvgE7EEOrcpTuKUCbSo5NHPFUvu6G7LW~Gg2u11RmSRDvIigEzkwOM9xU9NgbtWPguEgNMVjnt6LdINqF897asut73zR45TAKoNf8lhiSVnlfGSSK~6EztVB9GllJcdMNle-lEaWS-pxDxqD9lratLt~elRKUFXqyDrWYMQ__",
      title: "The White Lotus Season 2: Explaining Every Wellness Buzzword on the Show So Far",
      description: "We're at a full-blown wellness resort this time around, and there are a few terms to know.",
      date: "Mar 30, 2025",
    },
    {
      url: "https://s3-alpha-sig.figma.com/img/4a30/1254/0b9f66b88591a125796d1a77e275be3c?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=fyHXEOCj6hmTfYxkUUV~An06Ywvx0tvl1McU-KShNSnWg1~hOAeN1j9~kJFXeyTzuMsrt7hxXpJKSzu3Ia5RB9BPm5HKPEhARoMOlOmn-HVAjGZ4DgWrGN5MKhtYLYhvCBrcWTkYW99uBk85A2BHLzlKnpgAszfiTtozUAb7BWLZKxNtvgE7EEOrcpTuKUCbSo5NHPFUvu6G7LW~Gg2u11RmSRDvIigEzkwOM9xU9NgbtWPguEgNMVjnt6LdINqF897asut73zR45TAKoNf8lhiSVnlfGSSK~6EztVB9GllJcdMNle-lEaWS-pxDxqD9lratLt~elRKUFXqyDrWYMQ__",
      title: "The White Lotus Season 3: Explaining Every Wellness Buzzword on the Show So Far",
      description: "We're at a full-blown wellness resort this time around, and there are a few terms to know.",
      date: "Mar 01, 2025",
    },
  ];

  const icon: React.ReactNode = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      version="1.1"
      xmlnsXlink="http://www.w3.org/1999/xlink"
      width="40"
      height="40"
      x="0"
      y="0"
      viewBox="0 0 24 24"
      xmlSpace="preserve">
      <g transform="matrix(9.184850993605151e-17,-1.5000000000000007,1.5000000000000007,9.184850993605151e-17,-5.8404245376586985,29.203780889511105)">
        <g fill="#000">
          <path
            d="M7.146 7.146a.75.75 0 0 1 1.061 0l8.5 8.5a.75.75 0 1 1-1.06 1.061l-8.5-8.5a.75.75 0 0 1 0-1.06z"
            fill="#ffffff"
            opacity="1"
            data-original="#000000"></path>
          <path
            d="M16.177 6.427a.75.75 0 0 1 .75.75v9a.75.75 0 0 1-.75.75h-9a.75.75 0 0 1 0-1.5h8.25v-8.25a.75.75 0 0 1 .75-.75z"
            fill="#ffffff"
            opacity="1"
            data-original="#000000"></path>
        </g>
      </g>
    </svg>
  );

  return (
    <div>
      <HeaderSections urls={data} config={configPreview} />
      <div className="container">
        <div>
          <h2>Recent Articles</h2>
          <div className="mt-10 flex items-center !space-x-4">
            {/* <SwiperComponent
              className="grow [&_.swiper-button-prev]:!text-black [&_.swiper-button-next]:!text-black [&>.swiper-wrapper]:max-w-40 [&_.swiper-button-prev]:!w-4 [&_.swiper-button-prev]:!h-4 [&_.swiper-button-prev:after]:!text-base [&_.swiper-button-next]:!w-4 [&_.swiper-button-next]:!h-4 [&_.swiper-button-next:after]:!text-base [&_.swiper-button-prev]:!top-[calc(50%_-_-14px)] [&_.swiper-button-next]:!top-[calc(50%_-_-14px)] !px-11 after:content-[''] after:absolute after:top-0 after:bottom-0 after:right-0 after:w-11 after:h-11 after:bg-white after:z-[1]"
              config={configChip}
              slides={Array.from({ length: 6 }).map((data, i) => (
                <div className="py-1">
                  <Button
                    classNames="w-full"
                    key={i}
                    label={<p className="line-clamp-1 font-normal text-sm">AWAKENING BANGKOK</p>}
                    impact="outlined"
                    size="small"
                    shape="pill"
                    tone="light"
                  />
                </div>
              ))}
            /> */}

            {/* <SwiperComponent
              prevElclassName={"swiper-button-prev2"}
              nextElclassName={"swiper-button-next2"}
              className="grow [&_.swiper-button-prev]:!text-black [&_.swiper-button-next]:!text-black [&_.swiper-button-prev]:!w-4 [&_.swiper-button-prev]:!h-4 [&_.swiper-button-prev:after]:!text-base [&_.swiper-button-next]:!w-4 [&_.swiper-button-next]:!h-4 [&_.swiper-button-next:after]:!text-base [&_.swiper-button-prev]:!top-[calc(50%_-_-14px)] [&_.swiper-button-next]:!top-[calc(50%_-_-14px)]"
              config={configChip}
              slides={Array.from({ length: 6 }).map((data, i) => (
                <div key={i} className="py-1">
                  <Button
                    classNames="max-w-2xl"
                    label={<p className="line-clamp-1 font-normal text-sm">AWAKENING BANGKOK</p>}
                    impact="outlined"
                    size="small"
                    shape="pill"
                    tone="light"
                  />
                </div>
              ))}
            /> */}
            <Search classNames="flex-none" />
          </div>
        </div>
        <div className="mt-8 grid lg:grid-cols-3 md:grid-cols-2 gap-4">
          {Array.from({ length: 20 }).map((_, i) => (
            <React.Fragment key={i}>
              <BlogCard
                href={`articles/detail/${i.toString()}`}
                imageUrl={
                  (i + 1) % 1 === 0
                    ? "https://i.pinimg.com/474x/9b/aa/c0/9baac0a0297414a73189675fd8db448f.jpg"
                    : "https://s3-alpha-sig.figma.com/img/a7ff/37a6/63683878654e07c2e1e519ed9102a855?Expires=1745193600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=tgVSxoE37lzcNKP-zSX2WOUzGy5pqVOrv-pUBTaQZmWlyrvQ94~gKpJofdUSGCT4Aq-HKDRDZiOzjBDW8689Nb8BF0m51oV-D6tboyIHWs9qTpZSfrvYP2ZwMVx4N3eG1lDf7VA79e8OCjoomdyFl7hEV9ymvAYShGa3SbDiGrAGgt0nBCw1knRAQHMgnyXuOYeM00~JjvrnaCQJYDf1HlcgezRMPjD1q2CWDgBpnhADJQy8bFQd1k4PdgEXZNqXcs88t7rxZnxZMg9e3NUTiG9eXuv3Vdbm0fX3HK827NarvcLePavGX1ZBs7lRGRxvBYfUYUP6UloLtDi~ahwYcQ__"
                }
                category="Art & Cultures"
                title="AWAKENING BANGKOK RETURNS TO PHRA NAKHON, NOV 8–1"
                date="May 29, 2025"
              />
              {(i + 1) % 9 === 0 && (
                <div className="lg:col-span-3 md:col-span-2 pt-10 pb-14 last:pb-0 px-">
                  <Banner
                    imageUrl="https://s3-alpha-sig.figma.com/img/a7ff/37a6/63683878654e07c2e1e519ed9102a855?Expires=1745193600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=tgVSxoE37lzcNKP-zSX2WOUzGy5pqVOrv-pUBTaQZmWlyrvQ94~gKpJofdUSGCT4Aq-HKDRDZiOzjBDW8689Nb8BF0m51oV-D6tboyIHWs9qTpZSfrvYP2ZwMVx4N3eG1lDf7VA79e8OCjoomdyFl7hEV9ymvAYShGa3SbDiGrAGgt0nBCw1knRAQHMgnyXuOYeM00~JjvrnaCQJYDf1HlcgezRMPjD1q2CWDgBpnhADJQy8bFQd1k4PdgEXZNqXcs88t7rxZnxZMg9e3NUTiG9eXuv3Vdbm0fX3HK827NarvcLePavGX1ZBs7lRGRxvBYfUYUP6UloLtDi~ahwYcQ__"
                    title="Who can show you around better than a local?"
                    buttonLabel="Let’s find yours"
                    icon={icon}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      <Banner
        icon={icon}
        classNames={"max-h-[480px]"}
        rounded={false}
        textPosition="left"
        imageUrl="https://s3-alpha-sig.figma.com/img/1102/3bdc/52fab95707301aafd701bc1d422b562a?Expires=1745193600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=QXBf4kOtstYhixXVKvV-wLCdPtiWsVtLaLP5OXczFtCMVfzkiF1BK08~JnS0WpmvJ-80luNPk2PWsakQkoUY-N1AiU~q4fA~sNYSTeHo45vTFjs8oKtJqyS5-d-kX0kaB6sDkvpGK6W6LKMZafLFGtn0PNDaE54RfNYwRC1afUJHPwssFAu41Y3u3AW~CF-kY0VrnAQ59TugkudswO7Vp4XRwfRqI9ywhBRtOUujdRNMREXtAaWCeIo6pFxJ~P8Xy1vJIDuULl2rluTN1067RnXqcbA2vCeTGne07hcZcuenrE82ljHmJKKEbfhjVPhnYH1WhOq8BIyXxydaT1w1VA__"
        title="Who can show you around better than a local?"
        buttonLabel="Let’s find yourss!"
      />
    </div>
  );
}

export default page;
