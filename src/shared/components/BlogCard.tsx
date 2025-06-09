"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";
import ImageComponent from "./Image";

type BlogCardProp = {
  classNames?: string | string[];
  imageUrl: string;
  category: string;
  title: string;
  date: string;
  href: string;
};

const BlogCard: React.FC<BlogCardProp> = ({ imageUrl, category, title, date, classNames = "", href = "#" }) => {
  const router = useRouter();

  const handleCategoryClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    router.push(category);
  };

  return (
    <Link href={href} className={`overflow-hidden group ${classNames}`}>
      <div className="overflow-hidden relative w-full aspect-[16/9] rounded-xl">
        <ImageComponent
          src={imageUrl}
          alt={title || "BlogImg"}
          classNames="object-cover group-hover:scale-125 transition-all duration-500"
        />
        <div
          onClick={handleCategoryClick}
          className="footnote !font-medium absolute top-4 left-4 bg-black/80 text-white px-2 py-1 rounded z-9 transition-all duration-300 hover:bg-black cursor-pointer">
          {category}
        </div>
      </div>

      <div className="py-2">
        <p className="!font-bold mb-2 line-clamp-2">{title}</p>
        <p className="footnote text-gray-500">{date}</p>
      </div>
    </Link>
  );
};

export default BlogCard;
