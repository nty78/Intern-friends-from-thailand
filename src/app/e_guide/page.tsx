"use client";
import ImageComponent from "@/shared/components/Image";
import React from "react";
import E_GuideCard from "@/shared/components/E_GuideCard";

function Page() {
  const details = [
    {
      icon: "/icons/e-guides/phone.svg",
      title: "See the very best of Thailand",
      detail:
        "Save time by planning your trip with a local travel expert who knows your destination better than anyone. And by getting the best local deals, the travel expert also saves you money when you book",
    },
    {
      icon: "/icons/e-guides/phone.svg",
      title: "See the very best of Thailand",
      detail:
        "Save time by planning your trip with a local travel expert who knows your destination better than anyone. And by getting the best local deals, the travel expert also saves you money when you book",
    },
    {
      icon: "/icons/e-guides/phone.svg",
      title: "See the very best of Thailand",
      detail:
        "Save time by planning your trip with a local travel expert who knows your destination better than anyone. And by getting the best local deals, the travel expert also saves you money when you book",
    },
    {
      icon: "/icons/e-guides/phone.svg",
      title: "See the very best of Thailand",
      detail:
        "Save time by planning your trip with a local travel expert who knows your destination better than anyone. And by getting the best local deals, the travel expert also saves you money when you book",
    },
  ];

  const datas = [
    {
      slug: "xcvasdfwerfsadasdasdf",
      img: "/images/ttt.jpg",
      title: "Bangkok - The City Never Sleep",
      reviews: 40,
      price: 600,
      newPrice: 320,
      rating: 3,
    },
    {
      slug: "xcvasdfwerfszxcvzxcvadf",
      img: "/images/ttt.jpg",
      title: "Bangkok - The Ci",
      reviews: 40,
      price: 600,
      newPrice: 320,
      rating: 4,
    },
    {
      slug: "xcvasdfwerfsadf",
      img: "/images/ttt.jpg",
      title: "Bangkok - The City Never Sleep",
      reviews: 1000,
      price: 600,
      newPrice: 320,
      rating: 1,
    },
    {
      slug: "xcvasdfwerfsadfasdaaa",
      img: "/images/ttt.jpg",
      title: "Bangkok - The City Never Sleep",
      reviews: 40,
      price: 600,
      newPrice: 320,
      rating: 4,
    },
    {
      slug: "xcvasdfwerfsadflkji",
      img: "/images/ttt.jpg",
      title: "Bangkok - The City Never Sleep",
      reviews: 40,
      price: 600,
      newPrice: 320,
      rating: 5,
    },
  ];

  return (
    <>
      <div className="relative w-full h-[758px]">
        <ImageComponent src="/images/e-guides/header.png" alt="Headesd" classNames="object-cover" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-[14dvw]">
          <h3 className="text-center">
            KNOW EXACTLY WHAT <br />
            YOU’LL NEED TO BUY AND PACK <br />
            FOR YOUR THAILAND TRIP
          </h3>
          <h5 className="!font-normal text-center">
            Discover the best of Thailand with easy-to-follow travel plans and insider tips.From iconic landmarks to
            hidden local favorites, our E-Guides are crafted to help you experience more, stress less, and travel
            deeper.
          </h5>
        </div>
      </div>
      <div className="py-[3dvw] bg-gray-50">
        <div className="container flex flex-col items-center space-y-10">
          <h4 className="!font-bold text-center">Why you should travel with Insight Guides</h4>
          <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-8">
            {details.map((detail, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="relative w-10 h-16 mb-4">
                  <ImageComponent src={detail.icon} alt={detail.title} classNames="object-cover" />
                </div>
                <p className="!font-bold">{detail.title}</p>
                <p className="footnote">{detail.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="container">
        <h1 className="text-center my-14">All Product</h1>
        <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
          {datas.map((data, i) => (
            <E_GuideCard data={data} key={i} />
          ))}
        </div>
      </div>
    </>
  );
}

export default Page;
