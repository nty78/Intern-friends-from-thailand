import { Rating } from "@mui/material";
import ImageComponent from "@/shared/components/Image";
import Link from "next/link";
import React from "react";

type E_GuideCardProp = {
  data: any;
};

function E_GuideCard({ data }: E_GuideCardProp) {
  return (
    <Link href={`e_guide/${data.slug}`} className="overflow-hidden group">
      <div className="overflow-hidden relative aspect-[4/4] md:aspect-[4/5]">
        <ImageComponent
          src={data.img}
          alt={data.title}
          classNames="object-cover group-hover:scale-125 transition-all duration-500"
        />
      </div>
      <div className="py-4 px-2 flex flex-col">
        <p className="!font-bold line-clamp-2">{data.title}</p>
        <div className="flex items-center py-3 space-x-1">
          <Rating
            name="read-only"
            value={data.rating > 5 ? 5 : data.rating}
            max={data.rating > 5 ? 5 : data.rating}
            sx={{
              color: "var(--color-primary)",
            }}
            readOnly
          />
          <p className="footnote text-gray-500 align-middle">{data.reviews < 99 ? data.reviews : "+99"} Reviews</p>
        </div>
        <div className="flex space-x-1.5">
          <p className="body text-gray-500 line-through">฿{data.price}</p>
          <p className="body">฿{data.newPrice}</p>
        </div>
      </div>
    </Link>
  );
}

export default E_GuideCard;
