import Counter from "../../common/Counter";

type Props = {
  h2Text: string;
  paraText: string;
  counters: {
    id: number;
    target: number;
    duration: number;
    content: string;
    className: string;
    paraText:string;
  }[];
};

function Introduction({ h2Text, paraText, counters }: Props) {
  return (
    <section>
      <div className="stn-pad-x space-y-4 mb-[50px]">
        <div>
          <h2 className="stn-h2 text-purple-1">{h2Text}</h2>
          <p className="text-black-2">{paraText}</p>
        </div>
        <div className="grid md:grid-cols-12 gap-5">
          {counters.map((counter, index) => {
            const { target, duration, content, className, paraText } = counter;
            return (
              <div
                key={index}
                className={`${
                  index === 0
                    ? "md:col-span-6 bg-gray-4 text-dark-purple-1"
                    : "md:col-span-3 bg-dark-purple-1 text-white"
                } rounded-lg p-4 xl:h-35`}
              >
                <Counter
                  target={target}
                  duration={duration}
                  content={content}
                  className={className}
                />
                <p>{paraText}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Introduction;
