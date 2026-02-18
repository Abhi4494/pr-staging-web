"use client";
import dynamic from "next/dynamic";

/**
 * LoaderV3 - Lottie animation loader
 *
 * Performance: DotLottie is dynamically imported to avoid bundling
 * ~55KB of unused JS in the main chunk. The animation only loads
 * when this component is rendered.
 */

const DotLottieReact = dynamic(
  () =>
    import("@lottiefiles/dotlottie-react").then((mod) => mod.DotLottieReact),
  {
    ssr: false,
    loading: () => (
      <div className="w-full h-full flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin" />
      </div>
    ),
  }
);

const LoaderV3 = () => {
  return (
    <div className="w-full h-full">
      <DotLottieReact
        src="https://lottie.host/89ec7a42-74ad-4c5d-8c7d-64e674032d67/cks6PZK44v.lottie"
        loop
        autoplay
      />
    </div>
  );
};

export default LoaderV3;
