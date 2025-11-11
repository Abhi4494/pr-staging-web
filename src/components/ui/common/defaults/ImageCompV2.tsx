"use client";

import Image, { ImageProps } from "next/image";
import React from "react";
import ImageLaoder from "../loader/ImageLoader";

// Extending the ImageProps to include custom props like customClassName
interface CustomImageProps extends ImageProps {
  loaderTheme?: "dark" | "light";
  customClassName?: string; // Adding a custom optional prop
  defaultClassName?: string;
  customImageClassName?: string;
  defaultImageClassName?: string;
  fallbackSrc?: string;
}

function ImageCompV2({
  loaderTheme = "light",
  customClassName,
  defaultClassName = "flex",
  customImageClassName,
  defaultImageClassName = "object-cover w-full h-full",
  fallbackSrc = "/no_image_available.jpg",
  ...props
}: CustomImageProps) {
  const { src, width, height, alt, ...rest } = props;
  const [imgSrc, setImgSrc] = React.useState(src);

  // State to track if the image is loaded
  const [isLoaded, setIsLoaded] = React.useState(false);

  // Handler when the image finishes loading
  const handleImageLoad = () => {
    setIsLoaded(true); // Image has loaded, stop showing the fallback
  };

  React.useEffect(() => {
    setImgSrc(src);
  }, [src]);

  return (
    <>
      <div className={`relative ${customClassName || ""} ${defaultClassName || ""}`}>
        {!isLoaded && (
          <div className="absolute inset-0 z-0">
            <ImageLaoder theme={loaderTheme} />
          </div>
        )}
        {
           <Image
            {...rest}
            src={imgSrc}
            alt={alt ?? ""}
            width={width ?? 500}
            height={height ?? 500}
            onLoad={handleImageLoad}
            onError={() => {
              setImgSrc(fallbackSrc);
            }}
            className={`${customImageClassName || ""} ${defaultImageClassName || ""} `}
          />
        }
      </div>
    </>
  );
}

export default ImageCompV2;
