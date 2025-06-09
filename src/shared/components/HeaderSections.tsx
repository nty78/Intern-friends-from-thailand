import React from "react";
import SwiperComponent from "./Swiper";
import { SwiperOptions } from "swiper/types";
import { formatDate } from "@/utils/dateUtil";
import Link from "next/link";
import ImageComponent from "./Image";
import { useWindowWidth } from "@/hook/useWindowWidth";

type HeaderSectionsProps = {
  urls: any[];
  config: SwiperOptions;
};

const HeaderSections: React.FC<HeaderSectionsProps> = ({ config, urls }) => {
  const width = useWindowWidth();
  const isMobile = width < 768;

  return (
    <div className="relative w-full overflow-hidden">
      <SwiperComponent
        slides={urls.map((data, i) => (
          <Link key={i} href={`/articles/${data?.slug}`}>
            <div className="relative w-full aspect-[16/9] max-h-[700px]">
              <ImageComponent
                src={isMobile ? data?.articleCoverImage?.imageThumbnailUrls : data?.articleCoverImage?.fileUrl}
                alt={data?.title}
                classNames="object-cover"
              />
              <div className="absolute inset-0 flex flex-col items-start justify-end text-white text-left bg-black/40 p-16">
                <h3 className="line-clamp-2">{data?.title}</h3>
                <h5 className="!font-normal line-clamp-1">{data?.subtitle}</h5>
                <p className="body line-clamp-1 text-zinc-400">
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
