"use client";
// MethodologySection.tsx
import Image from "next/image";
import Btn from "../../common/Btn";

type Props = {
  bottomBgcolor?: string;
  title?: string;
  description: string;
  buttonText: string;
  imageUrl?: string;
  path?: string;
};

export default function MethodologySection({
  //   title,
  bottomBgcolor = "bg-purple-3",
  description,
  buttonText,
  imageUrl,
  path = "",
}: Props) {
  return (
    <section className="relative w-full py-12 bg-white md:py-20">
      <div className="relative z-1 max-w-4xl xl:max-w-5xl stn-pad-x grid gap-8 items-center mx-auto">
        {/* Text Section */}
        <div className="space-y-4 grid md:grid-cols-12 items-center">
          <h2 className="text-[25px] md:text-5xl lg:text-5xl xl:text-6xl col-span-full lg:col-span-5 text-purple-1 w-fit space-x-2 lg:space-x-0 leading-15!">
            <span className="lg:block">Our</span>
            <span className="lg:block">Methodology</span>
          </h2>
          <p className="text-black-1 col-span-full lg:col-span-7 md:text-lg leading-8">
            {description}
          </p>
          <Btn
            href={path}
            pressScale={0.97}
            className="mt-4 px-4 py-2 md:px-15 md:py-4 w-fit md:col-span-full rounded-full bg-purple-1 text-white text-sm hover:bg-purple-2 transition"
          >
            {buttonText}
          </Btn>
        </div>

        {/* Image Section */}
        <div className="rounded-lg overflow-hidden shadow-lg">
          <Image
            src={imageUrl ?? "/methodology.webp"}
            alt="Methodology Illustration"
            width={500}
            height={500}
            className="w-full h-auto object-cover"
          />
        </div>
      </div>
      <div
        className={`absolute z-0 bottom-0 ${bottomBgcolor} h-30 md:h-[200px] lg:h-[345px] w-full`}
      ></div>
    </section>
  );
}
