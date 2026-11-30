import Button from "../../common/Button";
import ImageComp from "../../common/defaults/ImageComp";
import { Card } from "./MethodologyContainer";

type Props = Card;

function MethodologyCard(props: Props) {
  const { image, title, description, buttonLabel, link, showBtn } = props;

  const style = {
    boxShadow: "1px 2px 8px 0 rgba(218, 218, 218, 0.25)",
  };

  return (
    <>
      <div
        className="flex flex-col md:flex-row gap-4 lg:gap-7 p-[12px] lg:p-[25px] rounded-lg border border-gray-2 bg-white"
        style={style}
      >
        <div className="basis-[40%] w-full">
          <ImageComp
            src={image}
            alt={title}
            width={500}
            height={500}
            defaultClassName="w-full h-full rounded-md"
          />
        </div>
        <div className="basis-[55%] flex flex-col justify-center">
          <h2 className="stn-h2 text-purple-1">{title}</h2>
          <p className="text-black-1 w-full">{description}</p>
          {showBtn && (
            <Button
              link={link !== "#" ? link : undefined}
              label={buttonLabel}
              className="w-fit text-white mt-2 lg:mt-6 p-2 lg:px-6 lg:py-4 rounded-xl bg-purple-1 hover:bg-purple-2"
            />
          )}
        </div>
      </div>
    </>
  );
}

export default MethodologyCard;
