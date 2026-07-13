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

  // 2026-07-10 — Guard against a backend-fabricated "no image" URL. Some list
  // endpoints (first hit: press-release `similar_press_releases[].Image`) return
  // a broken fallback like `…/pressrelease/files/<guid>procurement-resource-logo.png`
  // when a record has no uploaded image — the GUID is glued straight onto the
  // site-logo filename with no separator, so the file 404s. Passing that to
  // next/image made the SERVER-side optimizer fetch it and log `upstream image
  // response failed … 404`; the onError handler below only rescued it
  // client-side, after a broken-image flash. Normalizing the src to the local
  // placeholder up-front means the optimizer never touches the bad URL. Matched
  // by filename suffix (query stripped) so it stays inert for every real image.
  // NOTE: permanent fix is backend — return "" / null for image-less records
  // instead of fabricating this URL (tracked separately).
  const BROKEN_FALLBACK_SUFFIX = "procurement-resource-logo.png";
  const isBrokenBackendFallback =
    typeof src === "string" &&
    src.split("?")[0].endsWith(BROKEN_FALLBACK_SUFFIX);
  // OLD (preserved per repo rule "never delete old code"):
  //   const resolvedSrc = src || fallbackSrc;
  const resolvedSrc = !src || isBrokenBackendFallback ? fallbackSrc : src;

  // OLD (preserved per repo rule "never delete old code"):
  //   const [imgSrc, setImgSrc] = React.useState(src || fallbackSrc);
  const [imgSrc, setImgSrc] = React.useState(resolvedSrc);

    React.useEffect(() => {
      // OLD (preserved per repo rule "never delete old code"):
      //   setImgSrc(src || fallbackSrc);
      setImgSrc(resolvedSrc);
    }, [resolvedSrc]);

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