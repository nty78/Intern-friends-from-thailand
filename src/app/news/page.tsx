"use client";
import Banner from "@/shared/components/Banner";
import BlogCard from "@/shared/components/BlogCard";
import Button from "@/shared/components/Button";
import Search from "@/shared/components/Search";
import SwiperComponent from "@/shared/components/Swiper";
import { ArrowUpRightIcon } from "@heroicons/react/24/solid";
import React, { useEffect, useRef, useState } from "react";
import { SwiperOptions } from "swiper/types";

function page() {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const filterButton: any[] = [
    { label: "News", value: "news" },
    { label: "Promotion", value: "promotion" },
    { label: "Event", value: "event" },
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
      <div className="container">
        <div>
          <div className="flex items-center" ref={searchRef}>
            {isSearchOpen === false && <h2>Lastset News</h2>}
            <div className="flex md:hidden w-fit grow justify-end">
              <Search classNames="flex-none" icon={true} isOpen={isSearchOpen} setIsOpen={setIsSearchOpen} />
            </div>
          </div>
          <div className="mt-5 lg:mt-10 flex items-center justify-between">
            <div className="flex space-x-2 grow border-r border-gray-300">
              {filterButton.map((data, i) => (
                <Button
                  key={i}
                  classNames="w-auto"
                  label={<p className="line-clamp-1 !font-normal !text-sm">{data.label}</p>}
                  impact="outlined"
                  size="small"
                  shape="pill"
                  tone="light"
                />
              ))}
            </div>
            <div className="hidden md:block pl-4">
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

export default page;
