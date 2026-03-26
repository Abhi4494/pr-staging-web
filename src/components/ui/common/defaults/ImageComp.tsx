"use client";

import Image, { ImageProps } from "next/image";
import React from "react";

// Extending the ImageProps to include custom props like customClassName
interface CustomImageProps extends ImageProps {
  customClassName?: string; // Adding a custom optional prop
  defaultClassName?: string;
  customImageClassName?: string;
  defaultImageClassName?: string;
  fallbackSrc?: string;
}

function ImageComp({
  customClassName,
  defaultClassName = "flex",
  customImageClassName,
  defaultImageClassName = "object-cover w-full h-full",
  fallbackSrc = "/no_image_available.jpg",
  ...props
}: CustomImageProps) {
  const { src, width, height, alt, ...rest } = props;
  const [imgSrc, setImgSrc] = React.useState(src || fallbackSrc);

    React.useEffect(() => {
      setImgSrc(src || fallbackSrc);
    }, [src, fallbackSrc]);

  return (
    <>
      <div className={`${customClassName} ${defaultClassName}`}>
        <Image
          {...rest}
          src={imgSrc}
          alt={alt ?? ""}
          width={width ?? 500}
          height={height ?? 500}
          onError={() => {
            setImgSrc(fallbackSrc);
          }}
          className={`${customImageClassName} ${defaultImageClassName} `}
          />
      </div>
    </>
  );
}

export default ImageComp;