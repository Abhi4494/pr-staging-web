import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { isArrayValidAndNotEmpty } from "@/utils/helpers";

interface Props {
  h2Text: string;
  desc: string;
  subDesc?: string;
  image?:string;
  subList?: {
    title?: string;
    desc?: string;
  }[];
  linkText?: string;
  link?: string;
}

const SupplierCommon = (props: Props) => {
  const {
    h2Text,
    desc,
    // subDesc = "",
    image="/supplier-compass/map.webp",
    subList = [],
    linkText = "View More",
    link = "",
  } = props;

  const isSubListValid = isArrayValidAndNotEmpty(subList);

  return (
    <section className="stn-pad-x py-[25px] md:py-[50px]">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10">
        <div className="col-span-6">
          <div>
            <h2 className="text-xl md:text-2xl stn-h2 font-normal text-purple-1 mb-4">
              {h2Text}
            </h2>
            <p className="text-black-1 text-base mb-6 leading-relaxed">{desc}</p>
            {isSubListValid &&
              subList.map(({ title, desc }, index) => {
                const isValid = !!(title && desc);
                return (
                  isValid && <ul key={index} className="list-disc pl-4 text-black-1 mb-6 space-y-2">
                    <li>
                      {title && <p className="font-medium">{title}</p>}
                      {desc && <p className="text-black-2">{desc}</p>}
                    </li>
                  </ul>
                );
              })}
            <Link
              href={link ? `/${link}` : "#"}
              aria-label="Get in touch"
              className="group inline-flex items-center gap-3 rounded-2xl px-6 py-3 md:px-7 md:py-3.5 bg-purple-1 text-white text-base md:text-lg font-normal focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-2"
            >
              <span>{linkText}</span>
              <span className="grid place-items-center h-6 w-6 md:h-7 md:w-7 text-white  transform transition-transform duration-200 group-hover:translate-x-1">
                <ArrowRight className="h-4 w-4 md:h-6 md:w-6 " />
              </span>
            </Link>
          </div>
        </div>
        <div className="col-span-6">
          <div className="rounded-xl overflow-hidden w-full h-full">
            <Image
              src={image}
              alt="Supplier performance dashboards preview"
              width={577}
              height={486}
              className="h-full w-full object-cover"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupplierCommon;
