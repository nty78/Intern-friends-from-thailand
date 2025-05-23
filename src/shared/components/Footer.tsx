"use client";
import Link from "next/link";
import Image from "next/image";
import React, { useState } from "react";
import Icons from "./Icons";
import { ChevronDownIcon } from "@heroicons/react/24/solid";

type Platform = {
  alt: string;
  link: string;
  img: string;
};

const Footer = () => {
  const platforms: Platform[] = [
    {
      alt: "Facebook",
      link: "",
      img: "/icons/footer/Facebook.svg",
    },
    {
      alt: "Twitter",
      link: "",
      img: "/icons/footer/Twitter.svg",
    },
    {
      alt: "Instagram2",
      link: "",
      img: "/icons/footer/Instagram2.svg",
    },
    {
      alt: "Youtube2",
      link: "",
      img: "/icons/footer/Youtube2.svg",
    },
  ];

  const menu = [
    {
      head: "Friend from Thailand",
      items: [
        { label: "Travel to Thailand", href: "/travel-to-thailand" },
        { label: "City", href: "/city" },
        { label: "Find Local", href: "/find-local" },
        { label: "Experience", href: "/experience" },
        { label: "E-Guide", href: "/e-guide" },
        { label: "Articles", href: "/articles" },
        { label: "News Update", href: "/news-update" },
      ],
    },
    {
      head: "Support",
      items: [
        { label: "Help Center", href: "/help-center" },
        { label: "ศูนย์ช่วยเหลือลูกค้า", href: "/customer-support" },
      ],
    },
    {
      head: "Work with us",
      items: [
        { label: "สมัคร Local", href: "/local" },
        { label: "สมัคร Experience", href: "/experience" },
        { label: "Become part of Grobal", href: "/become-part-of-grobal" },
        { label: "สมัครงานกับเรา", href: "/register" },
      ],
    },
    {
      head: "Company",
      items: [
        { label: "About us", href: "/about-us" },
        { label: "Investors", href: "/investor" },
        { label: "Support and Donation", href: "/support-and-donation" },
        { label: "Contact us", href: "/contact-us" },
      ],
    },
  ];

  const sponso = [
    {
      color: "#522D8A",
      urlImg: "/images/dbd.jpg",
      title: "เลขที่ใบอนุญาต DBD",
      number: "1234586794545",
    },
    {
      color: "#170896",
      urlImg: "/images/ttt.jpg",
      title: "ใบอนุญาตประกอบธุรกิจนำเที่ยว",
      number: "1234586794545",
    },
  ];

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <footer className="bg-[#0a0a0a] text-white">
      <div className="mx-auto p-0 max-w-7xl">
        <div className="md:flex justify-between py-10 px-6 border-b md:space-x-6">
          <div className="flex-none max-w-80 md:max-w-full flex flex-col space-y-6 lg:mb-0 mb-8">
            <div className="relative w-full h-7">
              <Image src="/logo.svg" alt="logo" fill className="object-contain" />
            </div>
            <div className="hidden md:flex flex-col space-y-4">
              {sponso.map((data, index) => (
                <div key={index} className="flex items-center rounded-lg" style={{ backgroundColor: data.color }}>
                  <Image
                    src={data.urlImg}
                    alt={data.title}
                    width={56}
                    height={56}
                    priority={false}
                    className="object-contain rounded-l-xl"
                  />
                  <div className="ml-3 text-sm">
                    <p>{data.title}</p>
                    <p>{data.number}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="hidden md:flex flex-col space-y-2">
              <h6>Follow Our Social Media:</h6>
              <Icons
                items={platforms}
                classNames="!space-x-2"
                classButton="!ring-0 !ring-offset-0 !hover:ring-0 !hover:ring-offset-0 !focus:ring-0 !focus:ring-offset-0 rounded-full overflow-hidden w-12 h-12"
              />
            </div>
          </div>
          <div className="hidden md:grid lg:grid-cols-2 2xl:grid-cols-4 gap-4 w-full md:max-w-[65%]">
            {menu.map((menu, index) => (
              <div key={index} className="text-sm font-normal">
                <p className="border rounded-full px-4 py-1 2xl:w-48">{menu.head}</p>
                <ul className="mt-3 space-y-1">
                  {menu.items.map((item, idx) => (
                    <li key={idx}>
                      <Link
                        href={item.href}
                        className="relative inline-block px-4 after:absolute after:left-4 after:bottom-0 after:h-[1px] after:bg-white after:w-0 hover:after:w-[calc(100%-2rem)] after:transition-all after:duration-250">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="md:hidden space-y-2">
            {menu.map((menu, index) => (
              <div key={index} className="border-b border-gray-500 overflow-hidden">
                <button
                  onClick={() => toggleIndex(index)}
                  className="flex justify-between items-center w-full px-4 py-2 text-left text-sm font-medium focus:outline-none">
                  {menu.head}
                  <ChevronDownIcon
                    className={`w-5 h-5 text-white transition-transform ${openIndex === index ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  className={`px-4 text-sm text-gray-300 transition-all duration-300 overflow-hidden ${
                    openIndex === index ? "max-h-[500px] pb-2 pt-1" : "max-h-0"
                  }`}>
                  <ul className="space-y-1">
                    {menu.items.map((item, idx) => (
                      <li key={idx}>
                        <Link
                          href={item.href}
                          className="relative inline-block px-4 after:absolute after:left-4 after:bottom-0 after:h-[1px] after:bg-white after:w-0 hover:after:w-[calc(100%-2rem)] after:transition-all after:duration-250">
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-700 p-6">
          <p className="text-gray-400 text-base">
            ©2025 Friend from Thailand ・{" "}
            <Link
              href="#"
              className="relative inline-block text-base px-4 after:absolute after:left-4 after:bottom-0 after:h-[1px] after:bg-gray-400 after:w-0 hover:after:w-[calc(100%-2rem)] after:transition-all after:duration-250">
              Term
            </Link>{" "}
            ・{" "}
            <Link
              href="#"
              className="relative inline-block text-base px-4 after:absolute after:left-4 after:bottom-0 after:h-[1px] after:bg-gray-400 after:w-0 hover:after:w-[calc(100%-2rem)] after:transition-all after:duration-250">
              Privacy Policy
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
