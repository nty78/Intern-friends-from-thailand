import React from "react";
import Button from "./Button";
import ImageComponent from "./Image";

interface BannerProps {
  imageUrl: string;
  title?: string;
  classNames?: string | string[];
  rounded?: boolean;
  textPosition?: "left" | "right";
  buttonLabel?: string;
  icon?: React.ReactNode;
}

const Banner: React.FC<BannerProps> = ({
  imageUrl,
  title,
  classNames,
  buttonLabel,
  rounded = true,
  textPosition = "right",
  icon,
}) => {
  return (
    <div
      className={`relative w-full overflow-hidden flex items-center aspect-[16/9] max-h-56 ${classNames} ${
        rounded ? "rounded-xl" : ""
      }`}>
      <ImageComponent src={imageUrl} alt={title || "Banner"} classNames="object-cover" />
      <div className="absolute inset-0 bg-black/20" />
      <div
        className={`relative z-10 flex justify-between w-full py-6 ${textPosition === "right" ? "px-4 md:px-8" : "px-8 md:px-24 lg:px-80"}`}>
        {textPosition === "right" && <div className="flex-1" />}
        <div
          className={`flex flex-col justify-center text-white max-w-md ${textPosition === "right" ? "items-end" : "items-start"}`}>
          <h5 className={`!font-bold mb-4 ${textPosition === "right" ? "text-right" : "text-left"}`}>{title}</h5>
          {buttonLabel && (
            <Button
              classNames="callout !font-medium min-w-32 text-sm md:min-w-40 md:text-base lg:min-w-48 lg:text-lg py-2.5 px-4 md:py-4 md:px-6 lg:py-6.5 lg:px-8"
              label={buttonLabel}
              tone="primary"
              impact="bold"
              size="medium"
              shape="pill"
              icon={icon}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default Banner;
