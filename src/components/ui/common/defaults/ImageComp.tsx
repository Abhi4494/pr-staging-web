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
  const [imgSrc, setImgSrc] = React.useState(src);

    React.useEffect(() => {
      setImgSrc(src);
    }, [src]);

  return (
    <>
      <div className={`${customClassName} ${defaultClassName}`}>
        <Image
          {...rest}
          src={imgSrc}
          alt={alt ?? ""}
          width={width ?? 500}
          height={height ?? 500}
          onError={(e) => {
            // console.log("errpr");
            // setImgSrc(fallbackSrc);
            const target = e.target as HTMLImageElement;
            target.src = fallbackSrc;
          }}
          className={`${customImageClassName} ${defaultImageClassName}`}
        />
      </div>
    </>
  );
}

export default ImageComp;

//   onLoadingComplete={(result) => {
//     if (result.naturalWidth === 0) {
//       // Broken image
//       setImgSrc(fallbackSrc);
//     }
//   }}


//trial 