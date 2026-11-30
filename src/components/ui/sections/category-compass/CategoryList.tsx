import Image from "next/image";
import Button from "../../common/Button";
import { ChevronUp } from "lucide-react";
import { isEven } from "@/utils/helpers";

type Row = {
  id: number;
  imageUrl: string;
  altText: string;
  content: {
    h2text: string;
    paraText: string;
  };
  url: string;
};

type Props = {
  isCommonBtnText?: boolean;
  IsContentAlternate?: boolean;
  buttonText: string;
  rows: Row[];
};

function CategoryList({
  isCommonBtnText,
  buttonText,
  IsContentAlternate,
  rows,
}: Props) {
  if (false) console.log(isCommonBtnText, buttonText, IsContentAlternate, rows);
  return (
    <>
      <section>
        <div className="stn-pad-x space-y-4">
          {rows.map((row, index) => {
            const {
              imageUrl,
              altText,
              content: { h2text, paraText },
              url,
            } = row;

            const imageOrder = IsContentAlternate
              ? isEven(index)
                ? "order-1"
                : "order-2"
              : "order-1";
            const contentOrder = IsContentAlternate
              ? isEven(index)
                ? "order-2"
                : "order-1"
              : "order-2";

            return (
              <div
                key={index}
                className="grid md:grid-cols-2 items-center gap-2"
              >
                <div className={`md:${imageOrder}`}>
                  <Image
                    src={imageUrl}
                    width={800}
                    height={800}
                    alt={altText}
                    className="xl:max-h-[500px] w-full object-cover rounded-xl"
                  />
                </div>
                <div
                  className={`md:${contentOrder} rounded-xl bg-white h-full flex flex-col justify-center space-y-4 p-4`}
                >
                  <h2 className="stn-h2 text-purple-1">{h2text}</h2>
                  <p className="text-black-1 lg:mb-8">{paraText}</p>
                  {
                    <Button
                      className={`flex gap-2 w-fit group text-purple-2 border-b pb-2 ${url !== "#" ? "" : "pointer-events-none opacity-50"}`}
                      link={url !== "#" ? url : undefined}
                      label={buttonText}
                      Icon={ChevronUp}
                      iconClassNames="rotate-90 bg-purple-2 text-white scale-90 transition-transform group-hover:translate-x-3"
                    />
                  }
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default CategoryList;
