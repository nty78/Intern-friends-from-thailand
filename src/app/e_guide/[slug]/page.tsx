"use client";
import Button from "@/shared/components/Button";
import ImageComponent from "@/shared/components/Image";
import { Rating } from "@mui/material";
import React, { use } from "react";

function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const details = [
    {
      icon: "/icons/e-guides/phone.svg",
      detail:
        "Save time by planning your trip with a local travel expert who knows your destination better than anyone. And by getting the best local deals, the travel expert also saves you money when you book",
    },
    {
      icon: "/icons/e-guides/phone.svg",
      detail:
        "Save time by planning your trip with a local travel expert who knows your destination better than anyone. And by getting the best local deals, the travel expert also saves you money when you book",
    },
    {
      icon: "/icons/e-guides/phone.svg",
      detail:
        "Save time by planning your trip with a local travel expert who knows your destination better than anyone. And by getting the best local deals, the travel expert also saves you money when you book",
    },
  ];
  return (
    <>
      <div className="container flex justify-center space-x-[86px]">
        <div className="p-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)]">
          <div className="overflow-hidden relative w-[20dvw] h-[55dvh] rounded-lg">
            <ImageComponent src="/images/ttt.jpg" alt="" classNames="object-cover" />
          </div>
        </div>
        <div className="flex flex-col justify-center w-[30dvw]">
          <h3>Bangkok : The City Naver Never Sleep</h3>
          <p className="py-4">
            We know that you’re SO excited for your visit, ready to explore an amazing, new city with so much to do. But
            if you’re like MANY of our followers, there’s one major thing you’re stressed about that you can’t possibly
            avoid: taking public transport. Tube, bus, train… you probably have questions circling in your brain like
          </p>
          <div className="flex items-center py-3 space-x-1">
            <Rating
              name="read-only"
              value={5}
              max={5}
              sx={{
                color: "var(--color-primary)",
              }}
              readOnly
            />
            <p className="footnote text-gray-500 align-middle">{"43"} Reviews</p>
          </div>
          <div className="flex space-x-4 py-4">
            <h4 className="!font-bold">฿{300}</h4>
            <h4 className="!font-normal text-gray-500 line-through">฿{600}</h4>
          </div>
          <Button
            label={<p className="!text-[22px] !font-bold">Buy Now</p>}
            impact="bold"
            size="small"
            shape="pill"
            tone="primary"
            classNames="w-[139px] h-12"
            // onClick={() => handleCategoryClick(category)}
          />
        </div>
      </div>
      <div className="py-[3dvw] bg-gray-50">
        <div className="container flex flex-col items-center space-y-24">
          <h4 className="!font-bold text-center">Your Bangkok Trip has been planned for you by a local</h4>
          <div className="grid xl:grid-cols-3 gap-56">
            {details.map((detail, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="relative w-10 h-16 mb-4">
                  <ImageComponent src={detail.icon} alt={i.toString()} classNames="object-cover" />
                </div>
                <p className="body text-gray-600">{detail.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Page;
