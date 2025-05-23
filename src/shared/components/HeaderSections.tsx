import React from "react";
import Image from "next/image";
import SwiperComponent from "./Swiper";
import { SwiperOptions } from "swiper/types";
import { formatDate } from "@/utils/dateUtil";
import Link from "next/link";

type HeaderSectionsProps = {
  urls: any[];
  config: SwiperOptions;
};

const HeaderSections: React.FC<HeaderSectionsProps> = ({ config, urls }) => {
  return (
    <div className="relative w-full overflow-hidden">
      <SwiperComponent
        slides={urls.map((data, i) => (
          <Link key={i} href={`/articles/${data?.slug}`}>
            <div className="relative w-full aspect-[16/9] max-h-[700px]">
              <Image
                src={
                  data?.articleCoverImage?.fileUrl
                    ? data?.articleCoverImage?.fileUrl
                    : "https://i.pinimg.com/474x/9b/aa/c0/9baac0a0297414a73189675fd8db448f.jpg"
                }
                alt={data?.title}
                fill
                className="object-cover"
                priority={false}
              />
              <div className="absolute inset-0 flex flex-col items-start justify-end text-white text-left bg-black/40 p-16">
                <h2 className="line-clamp-2">{data?.title}</h2>
                <p className="text-xs md:text-lg line-clamp-1">{data?.subtitle}</p>
                <p className="text-xs md:text-lg line-clamp-1 text-zinc-400">
                  {data?.publishedAt ? formatDate(data?.publishedAt, "MMM dd, yyyy") : "-"}
                </p>
              </div>
            </div>
          </Link>
        ))}
        config={config}
        className="custom-swiper [&_.swiper-button-prev]:!text-white [&_.swiper-button-next]:!text-white"
        load={true}
      />
    </div>
  );
};

export default HeaderSections;
