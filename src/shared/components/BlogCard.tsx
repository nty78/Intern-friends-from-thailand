"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

interface BlogCardProps {
  classNames?: string | string[];
  imageUrl: string;
  category: string;
  title: string;
  date: string;
  href: string;
}

const BlogCard: React.FC<BlogCardProps> = ({ imageUrl, category, title, date, classNames = "", href = "#" }) => {
  const router = useRouter();

  const handleCategoryClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    router.push(category);
  };

  return (
    <Link href={href} className={`overflow-hidden group ${classNames}`}>
      <div className="overflow-hidden relative w-full aspect-[16/9] rounded-xl">
        <Image
          src={imageUrl}
          alt={title}
          fill
          priority={false}
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-125 transition-all duration-500"
        />
        <div
          onClick={handleCategoryClick}
          className="absolute top-4 left-4 bg-black/70 text-white text-xs px-2 py-1 rounded z-10 transition-all duration-300 hover:bg-black cursor-pointer">
          {category}
        </div>
      </div>

      <div className="py-2">
        <p className="!text-sm md:!text-base lg:!text-lg !font-bold mb-2 line-clamp-2">{title}</p>
        <p className="!text-xs md:!text-sm text-gray-500">{date}</p>
      </div>
    </Link>
  );
};

export default BlogCard;
