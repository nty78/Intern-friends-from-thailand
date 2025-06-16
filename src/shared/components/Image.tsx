import Image from "next/image";
import { PhotoIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { CircularProgress } from "@mui/material";

type ImageProp = {
  src: string;
  alt: string;
  classNames?: string;
  priority?: boolean;
};

const ImageComponent: React.FC<ImageProp> = ({ src, alt, classNames = "", priority = false }) => {
  const [loading, setLoading] = useState(true);

  if (!src) {
    return (
      <span className="w-full h-full bg-gray-300 inline-flex justify-center items-center">
        <PhotoIcon className="h-6 w-6 text-gray-500" />
      </span>
    );
  }

  return (
    <span className="relative inline-block w-full h-full">
      {loading && (
        <span className="absolute inset-0 z-10 flex justify-center items-center bg-gray-100">
          <CircularProgress color="primary" size={20} />
        </span>
      )}
      <Image
        src={src}
        alt={alt || "Image"}
        className={classNames}
        fill
        priority={priority}
        onLoad={() => setLoading(false)}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />
    </span>
  );
};

export default ImageComponent;
