import MethodologyCard from "./Card";
import { Card } from "./MethodologyContainer";

type Props = {
  data: Card[];
};

function MethodologyCardList(props: Props) {
  const { data = [] } = props;
  const isDataPresent = Array.isArray(data) && data.length > 0;
  return (
    isDataPresent && (
      <div>
        <div className="flex flex-col gap-7">
          {data.map((card, index) => {
            return card.show && <MethodologyCard key={index} {...card} />;
          })}
        </div>
      </div>
    )
  );
}

export default MethodologyCardList;
