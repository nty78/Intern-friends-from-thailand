import React from "react";
import SwiperComponent from "./Swiper";
import { SwiperOptions } from "swiper/types";

type Slide = {
  url: string;
  title: string;
  description: string;
  date: string;
};

type HeaderSectionsProps = {
  urls: Slide[];
  config: SwiperOptions;
};

const HeaderSections: React.FC<HeaderSectionsProps> = ({ config, urls }) => {
  return (
    <div className="relative w-full overflow-hidden">
      <SwiperComponent
        prevElclassName={"swiper-button-prev"}
        nextElclassName={"swiper-button-next"}
        slides={urls.map((data, i) => (
          <div key={i} className="relative w-full aspect-[16/9] max-h-[700px]">
            <img src={data.url} alt={data.title} className="object-cover w-full h-full" loading="lazy" />
            <div className="absolute inset-0 flex flex-col items-start justify-end text-white text-left bg-black/40 p-16">
              <h2 className="line-clamp-2">{data.title}</h2>
              <p className="text-xs md:text-lg line-clamp-1">{data.description}</p>
              <p className="text-xs md:text-lg line-clamp-1 text-zinc-400">{data.date}</p>
            </div>
          </div>
        ))}
        config={config}
        className="custom-swiper [&_.swiper-button-prev]:!text-white [&_.swiper-button-next]:!text-white"
        load={true}
      />
    </div>
  );
};

export default HeaderSections;
