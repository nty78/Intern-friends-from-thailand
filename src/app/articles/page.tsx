"use client";
import React, { useEffect, useRef, useState } from "react";
import BlogCard from "@/shared/components/BlogCard";
import HeaderSections from "@/shared/components/HeaderSections";
import Search from "@/shared/components/Search";
import Banner from "@/shared/components/Banner";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { SwiperOptions } from "swiper/types";
import SwiperComponent from "@/shared/components/Swiper";
import Button from "@/shared/components/Button";
import { ArrowUpRightIcon } from "@heroicons/react/24/outline";

type Article = {
  url: string;
  title: string;
  description: string;
  date: string;
};

export default function Page() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const configPreview = {
    slidesPerView: 1,
    spaceBetween: 15,
    loop: true,
    pagination: {
      clickable: true,
    },
    navigation: true,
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
    slidesPerView: 1,
    spaceBetween: 10,
    breakpoints: {
      640: {
        slidesPerView: 2,
      },
      768: {
        slidesPerView: 3,
      },
      1024: {
        slidesPerView: 4,
      },
      1280: {
        slidesPerView: 5,
      },
    },
  } as SwiperOptions;

  const data: Article[] = [
    {
      url: "https://i.pinimg.com/474x/9b/aa/c0/9baac0a0297414a73189675fd8db448f.jpg",
      title: "The White Lotus Season 1: Explaining Every Wellness Buzzword on the Show So Far",
      description: "We're at a full-blown wellness resort this time around, and there are a few terms to know.",
      date: "Mar 29, 2025",
    },
    {
      url: "https://www.biztrip.co.uk/wp-content/uploads/2017/05/Business-Travel-Header-Image.jpg",
      title: "The White Lotus Season 2: Explaining Every Wellness Buzzword on the Show So Far",
      description: "We're at a full-blown wellness resort this time around, and there are a few terms to know.",
      date: "Mar 30, 2025",
    },
    {
      url: "https://www.biztrip.co.uk/wp-content/uploads/2017/05/Business-Travel-Header-Image.jpg",
      title: "The White Lotus Season 3: Explaining Every Wellness Buzzword on the Show So Far",
      description: "We're at a full-blown wellness resort this time around, and there are a few terms to know.",
      date: "Mar 01, 2025",
    },
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div>
      <HeaderSections urls={data} config={configPreview} />
      <div className="container">
        <div>
          <div className="flex items-center" ref={searchRef}>
            {isSearchOpen === false && <h2>Recent Articles</h2>}
            <div className="flex lg:hidden w-fit grow justify-end">
              <Search classNames="flex-none" icon={true} isOpen={isSearchOpen} setIsOpen={setIsSearchOpen} />
            </div>
          </div>
          <div className="mt-5 lg:mt-10 flex items-center !space-x-4">
            <SwiperComponent
              className="swiper-chip"
              config={configChip}
              slides={Array.from({ length: 9 }).map((_, i) => (
                <div className="py-1" key={i}>
                  <Button
                    classNames="max-w-31"
                    label={<p className="line-clamp-1 !font-normal !text-sm">AWAKENING BANGKOK</p>}
                    impact="outlined"
                    size="small"
                    shape="pill"
                    tone="light"
                  />
                </div>
              ))}
            />
            <div className="hidden lg:block grow pl-4">
              <Search classNames="flex-none" />
            </div>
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
                    icon={<ArrowUpRightIcon className="h-8 w-8 stroke-3" />}
                  />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>
      <Banner
        icon={<ArrowUpRightIcon className="h-8 w-8 stroke-3" />}
        classNames="max-h-[480px]"
        rounded={false}
        textPosition="left"
        imageUrl="https://s3-alpha-sig.figma.com/img/1102/3bdc/52fab95707301aafd701bc1d422b562a?Expires=1745193600&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=QXBf4kOtstYhixXVKvV-wLCdPtiWsVtLaLP5OXczFtCMVfzkiF1BK08~JnS0WpmvJ-80luNPk2PWsakQkoUY-N1AiU~q4fA~sNYSTeHo45vTFjs8oKtJqyS5-d-kX0kaB6sDkvpGK6W6LKMZafLFGtn0PNDaE54RfNYwRC1afUJHPwssFAu41Y3u3AW~CF-kY0VrnAQ59TugkudswO7Vp4XRwfRqI9ywhBRtOUujdRNMREXtAaWCeIo6pFxJ~P8Xy1vJIDuULl2rluTN1067RnXqcbA2vCeTGne07hcZcuenrE82ljHmJKKEbfhjVPhnYH1WhOq8BIyXxydaT1w1VA__"
        title="Who can show you around better than a local?"
        buttonLabel="Let’s find yourss!"
      />
    </div>
  );
}
