"use client";
import dynamic from "next/dynamic";

/**
 * LoaderV4 - Lottie animation loader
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

const LoaderV4 = () => {
  return (
    <div className="w-full h-full">
      <DotLottieReact
        src="https://lottie.host/5bf09b18-f08e-4589-94ff-097b89aded40/YnGxbpUJTe.lottie"
        loop
        autoplay
      />
    </div>
  );
};

export default LoaderV4;
