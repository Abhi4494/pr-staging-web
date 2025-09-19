import { Children } from "@/types";
import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useState, useEffect, ReactNode } from "react";

type IndicatorPosition =
  | "top-left"
  | "top-center"
  | "top-right"
  | "bottom-left"
  | "bottom-center"
  | "bottom-right";

type ArrowPosition = "inside" | "outside" | "top" | "bottom";

interface CarouselProps<T> {
  items: T[];
  renderItem?: (item: T, index: number) => ReactNode;
  children: Children;

  // behavior
  autoPlay?: boolean;
  autoPlayInterval?: number;
  loop?: boolean;
  initialIndex?: number;
  onSlideChange?: (index: number) => void;

  // controls
  showArrows?: boolean;
  showIndicators?: boolean;
  indicatorPosition?: IndicatorPosition;
  arrowPosition?: ArrowPosition;

  // styling
  className?: string;
  itemClassName?: string;
  indicatorClassName?: string;
  arrowClassName?: string;

  // slide control
  slidesPerView?: number; // Number of slides visible at once
  spaceBetweenSlides?: number; // Space between slides in pixels
}

function CustomCarousel<T>({
  items,
  // renderItem,
  children,
  autoPlay = false,
  autoPlayInterval = 3000,
  loop = true,
  initialIndex = 0,
  onSlideChange,

  showArrows = true,
  showIndicators = true,
  indicatorPosition = "bottom-center",
  arrowPosition = "inside",

  className = "",
  itemClassName = "",
  indicatorClassName = "",
  arrowClassName = "",

  slidesPerView = 1,
  spaceBetweenSlides = 10,
}: CarouselProps<T>) {
  const totalSlides = React.Children.count(children);

  const [current, setCurrent] = useState(initialIndex);

  const indicatersLength = Math.ceil(items.length / slidesPerView);
  const indicaters = Array.from(
    { length: indicatersLength },
    (_, index) => index + 1
  );

  function Slider() {
    return (
      <>
        {React.Children.map(children, (child, index) => {
          const lastItemIndex = totalSlides - 1;
          return (
            <div
              key={index}
              className={`${index} inline-block align-top ${itemClassName}`}
              style={{
                //transform: `translateX(-${current * (100)}%)`,
                width: `calc((100% - ${
                  (slidesPerView - 1) * spaceBetweenSlides
                }px)/${slidesPerView})`,
                marginRight: `${lastItemIndex ? spaceBetweenSlides : 0}px`, // Space between slides
              }}
            >
              {child}
            </div>
          );
        })}
      </>
    );
  }

  // autoplay
  useEffect(() => {
    if (!autoPlay) return;
    const interval = setInterval(() => {
      goToNext();
    }, autoPlayInterval);
    return () => clearInterval(interval);
  }, [current, autoPlay, autoPlayInterval]);

  const goToPrev = () => {
    setCurrent((prev) =>
      prev === 0 ? (loop ? indicaters.length - 1 : prev) : prev - 1
    );
  };

  const goToNext = () => {
    setCurrent((prev) =>
      prev === indicaters.length - 1 ? (loop ? 0 : prev) : prev + 1
    );
  };

  const goToIndex = (index: number) => {
    setCurrent(index);
    onSlideChange?.(index);
  };

  useEffect(() => {
    onSlideChange?.(current);
  }, [current]);

  // mapping positions to Tailwind classes
  const indicatorPositionClasses: Record<IndicatorPosition, string> = {
    "top-left": "top-2 left-2",
    "top-center": "top-2 left-1/2 -translate-x-1/2",
    "top-right": "top-2 right-2",
    "bottom-left": "bottom-2 left-2",
    "bottom-center": "bottom-2 left-1/2 -translate-x-1/2",
    "bottom-right": "bottom-2 right-2",
  };

  const arrowPositionClasses: Record<ArrowPosition, string[]> = {
    inside: ["left-0", "right-0", "top-1/2 -translate-y-1/2"],
    outside: ["-left-0", "-right-0", "bottom-0 -translate-y-1/2"],
    top: ["left-1/4", "right-1/4", "top-2"],
    bottom: ["left-1/4", "right-1/4", "bottom-2"],
    // inside: ["left-2", "right-2", "top-1/2 -translate-y-1/2"],
    // outside: ["-left-10", "-right-10", "top-1/2 -translate-y-1/2"],
    // top: ["left-1/4", "right-1/4", "top-2"],
    // bottom: ["left-1/4", "right-1/4", "bottom-2"],
  };

  const [leftArrow, rightArrow, vertical] = arrowPositionClasses[arrowPosition];

  // console.log(indicaters.length,"ff")

  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Slides */}
      <div
        className={`w-full whitespace-nowrap transition-transform duration-500 ease-in-out`}
        style={{
          transform: `translateX(calc(-${current} * 100% - ${
            spaceBetweenSlides * current
          }px)) `,
        }}
      >
        <Slider />
      </div>

      {/* Arrows */}
      {showArrows && (
        <>
          <button
            onClick={goToPrev}
            className={`absolute ${leftArrow} ${vertical} bg-black/70 px-2 py-1 rounded ${arrowClassName}`}
          >
            <ChevronLeft />
          </button>
          <button
            onClick={goToNext}
            className={`absolute ${rightArrow} ${vertical} bg-black/70 px-2 py-1 rounded ${arrowClassName}`}
          >
            <ChevronRight />
          </button>
        </>
      )}

      {/* Indicators */}
      {showIndicators && (
        <div
          className={`absolute flex gap-2 ${indicatorPositionClasses[indicatorPosition]} ${indicatorClassName}`}
        >
          {indicaters.map((_, index) => (
            <button
              key={index}
              onClick={() => goToIndex(index)}
              className={`w-3 h-3 rounded-full ${
                current === index ? "bg-black" : "bg-gray-400"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default CustomCarousel;

{
  /* {items.map((item, index) => {
  const lastItemIndex = items.length - 1;
  return (
    <div
      key={index}
      className={`inline-block align-top ${itemClassName}`}
      style={{
        //   transform: `translateX(-${current * (100)}%)`,
        width: `calc((100% - ${
          (slidesPerView - 1) * spaceBetweenSlides
        }px)/${slidesPerView})`,
        marginRight: `${lastItemIndex ? spaceBetweenSlides : 0}px`, // Space between slides
      }}
    >
      {renderItem(item, index)}
    </div>
  );
})} */
}


// example use case
// import CustomCarousel from "../../common/carousels/CustomCarousel.v1";

// const data = [
//   { id: 1, title: "Slide 1", color: "bg-red-300" },
//   { id: 2, title: "Slide 2", color: "bg-green-300" },
//   { id: 3, title: "Slide 3", color: "bg-blue-300" },
//   { id: 4, title: "Slide 4", color: "bg-red-300" },
//   { id: 5, title: "Slide 5", color: "bg-green-300" },
//   { id: 6, title: "Slide 6", color: "bg-blue-300" },
//   { id: 7, title: "Slide 7", color: "bg-red-300" },
//   { id: 8, title: "Slide 8", color: "bg-green-300" },
//   { id: 9, title: "Slide 9", color: "bg-blue-300" },
//   { id: 10, title: "Slide 10", color: "bg-blue-300" },
//   { id: 11, title: "Slide 11", color: "bg-blue-300" },
//   { id: 12, title: "Slide 12", color: "bg-blue-300" },
// ];

// function Carousel() {
//   return (
//     <div className="mt-10">
//       <CustomCarousel
//         slidesPerView={3} // Show 3 slides at a time
//         spaceBetweenSlides={20} // 20px between slides
//         items={data}
//         autoPlay={false}
//         autoPlayInterval={2500}
//         loop
//         showArrows
//         showIndicators
//         indicatorPosition="bottom-left"
//         arrowPosition="outside"
//         className="rounded-lg shadow-lg"
//         onSlideChange={(i) => console.log("Now on slide", i)}
//       >
//         {data.map((d, i) => {
//           return (
//             <div
//               key={i}
//               className={`h-48 flex items-center justify-center ${d.color}`}
//             >
//               <h2 className="text-xl font-bold">slide {i+1}</h2>
//             </div>
//           );
//         })}
//       </CustomCarousel>
//     </div>
//   );
// }

// export default Carousel;