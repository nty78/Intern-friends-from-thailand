import React from "react";
import SwiperComponent from "./Swiper";
import { SwiperOptions } from "swiper/types";
import { formatDate } from "@/utils/dateUtil";
import Link from "next/link";
import ImageComponent from "./Image";
import { useWindowWidth } from "@/hook/useWindowWidth";

type HeaderSectionsProps = {
  data: any[];
  config: SwiperOptions;
  classNames?: string;
};

const HeaderSections: React.FC<HeaderSectionsProps> = ({ config, data, classNames }) => {
  const width = useWindowWidth();
  const isMobile = width < 768;

  return (
    <div className={`relative w-full overflow-hidden px-4 md:px-10 ${classNames}`}>
      <SwiperComponent
        slides={data.map((data, i) => (
          <Link key={i} href={`/articles/${data?.slug}`}>
            <div className="relative w-full aspect-[16/9] h-[450px] md:h-[700px] max-h-[700px]">
              <ImageComponent
                src={isMobile ? data?.coverImageMobile?.fileUrl : data?.coverImage?.fileUrl}
                alt={data?.title}
                classNames="object-cover"
              />
              <div className="absolute inset-0 flex flex-col items-start justify-end text-white text-left bg-gradient-to-t from-black/70 via-black/40 to-transparent p-6 md:p-16">
                <h3 className="line-clamp-3 w-full break-words max-w-full">{data?.title}</h3>
                {!isMobile && (
                  <>
                    <h5 className="!font-normal line-clamp-1">{data?.subtitle}</h5>
                    <p className="body line-clamp-1 text-zinc-400">
                      {data?.publishedAt ? formatDate(data?.publishedAt, "MMM dd, yyyy") : "-"}
                    </p>
                  </>
                )}
              </div>
            </div>
          </Link>
        ))}
        config={config}
        className="custom-swiper [&_.swiper-button-prev]:!text-white [&_.swiper-button-next]:!text-white [&_.swiper]:rounded-2xl"
        load={true}
      />
    </div>
  );
};

export default HeaderSections;
