import Image from "next/image";
import Button from "../../common/Button";
import { ArrowRight } from "lucide-react";
import { isEven } from "@/utils/helpers";

type Row = {
  id: number;
  imageUrl: string;
  altText: string;
  content: {
    h2text: string;
    paraText: string;
  };
};

type Props = {
  isCommonBtnText?: boolean;
  IsContentAlternate?: boolean;
  buttonText: string;
  rows: Row[];
};

function CommodityList({
  //   isCommonBtnText,
  buttonText,
  IsContentAlternate,
  rows,
}: Props) {
  const style1 =
    "rounded-lg border border-gray-4 bg-white shadow-[1px_2px_8px_0_rgba(218,218,218,0.25)]";
  const style2 =
    "rounded-lg bg-gray-1 shadow-[1px_2px_8px_0_rgba(218,218,218,0.25)]";

  return (
    <>
      <section>
        <div className="stn-pad-x space-y-4">
          {rows.map((row, index) => {
            const {
              imageUrl,
              altText,
              content: { h2text, paraText },
            } = row;

            const style = isEven(index) ? style1 : style2;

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
                className={`grid md:grid-cols-2 items-center gap-2 p-4 lg:p-6 ${style}`}
              >
                <div className={`md:${imageOrder}`}>
                  <Image
                    src={imageUrl}
                    width={800}
                    height={800}
                    alt={altText}
                  />
                </div>
                <div
                  className={`md:${contentOrder} rounded-xl bg-white h-full flex flex-col justify-center space-y-3 lg:space-y-4 lg:p-4`}
                >
                  <h2 className="stn-h2-v2 text-purple-1">{h2text}</h2>
                  <p className="text-black-1">{paraText}</p>
                  <Button
                    className="flex gap-2 w-fit group bg-purple-1 text-white rounded-xl p-2 lg:p-3"
                    link="/"
                    label={buttonText}
                    Icon={ArrowRight}
                    iconClassNames="-rotate-45 text-white"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}

export default CommodityList;
