"use client";
import React from "react";
import Icons from "./Icons";
import ImageComponent from "./Image";
import Link from "next/link";
import { Menus } from "@/constants/menu";
import { usePathname } from "next/navigation";

type PlatformType = {
  alt: string;
  link: string;
  img: string;
};

function Header() {
  const pathname = usePathname();
  const platforms: PlatformType[] = [
    { alt: "Instagram", link: "", img: "/icons/header/Instagram.svg" },
    { alt: "Youtube", link: "", img: "/icons/header/Youtube.svg" },
    { alt: "Tiktok", link: "", img: "/icons/header/Tiktok.svg" },
  ];

  return (
    <>
      <div className="bg-primary py-2 h-20 px-6">
        <div className="relative h-full max-w-7xl mx-auto flex grow items-center justify-between">
          <div className="block md:hidden relative w-[80px] h-[50px]">
            <ImageComponent src="/logo_mobile.svg" alt="logo_mobile" classNames="bject-contain" />
          </div>
          <div className="hidden md:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="relative w-[300px] h-[50px]">
              <ImageComponent src="/logo.svg" alt="logo" classNames="bject-contain" />
            </div>
          </div>
          <Icons items={platforms} classNames="!space-x-3.5" />
          {/* <div className="hidden md:flex space-x-2.5">
          <Button label="SIGN UP" impact="bold" size="medium" shape="pill" tone="white" classNames={"text-primary"} />
          <Button
            label="LOG IN"
            impact="outlined"
            size="medium"
            shape="pill"
            tone="white"
            classNames={"text-white pr-0"}
            icon={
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
                <g>
                  <path
                    d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 5c1.7 0 3 1.3 3 3s-1.3 3-3 3-3-1.3-3-3 1.3-3 3-3zm0 13c-2.2 0-4.3-.9-5.8-2.5 2.2-3.2 6.5-4 9.7-1.8.7.5 1.3 1.1 1.8 1.8-1.4 1.6-3.5 2.5-5.7 2.5z"
                    fill="#ffffff"
                    opacity="1"
                    data-original="#000000"></path>
                </g>
              </svg>
            }
          />
        </div> */}
        </div>
      </div>
      <div className="hidden md:flex bg-gray-50 h-16 divide-x py-5 justify-center">
        {Menus.map((menu, i) => {
          const isActive = pathname === menu.href;
          return (
            <Link
              key={i}
              href={menu.href}
              className={`body px-6 line-clamp-1 hover:text-primary !font-bold ${
                isActive ? "text-primary" : "text-black"
              }`}>
              {menu.label}
            </Link>
          );
        })}
      </div>
    </>
  );
}

export default Header;
