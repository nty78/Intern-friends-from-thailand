import Image from "next/image";

type ImageProp = {
  src: string;
  alt: string;
  classNames?: string;
  priority?: boolean;
};

const ImageComponent: React.FC<ImageProp> = ({ src, alt, classNames = "", priority = false }) => {
  return (
    <Image
      src={src || "https://i.pinimg.com/474x/9b/aa/c0/9baac0a0297414a73189675fd8db448f.jpg"}
      alt={alt || "Image"}
      className={classNames}
      fill
      priority={priority}
    />
  );
};

export default ImageComponent;
