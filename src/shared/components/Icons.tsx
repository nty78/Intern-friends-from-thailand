import Link from "next/link";
import React from "react";
import Button from "./Button";
import Image from "next/image";

interface IconProps {
  items: {
    link: string;
    alt: string;
    img: string;
  }[];
  classNames?: string | string[];
  classButton?: string | string[];
}

const Icons: React.FC<IconProps> = ({ classNames, items, classButton }) => {
  return (
    <div className={`flex space-x-1.5 ${classNames}`}>
      {items.map((item, index) => (
        <Link key={index} href={item.link ?? "#"} target="_blank">
          <Button
            classNames={`w-10 h-10 !p-0 ${classButton}`}
            icon={
              <div className="relative w-12 h-12">
                <Image src={item.img} alt={item.alt} fill className="object-cover" priority={false} />
              </div>
            }
            shape="pill"
          />
        </Link>
      ))}
    </div>
  );
};

export default Icons;
