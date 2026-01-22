"use client";
import { useInView } from "react-intersection-observer";
import Counter from "../../common/Counter";
import ImageComp from "../../common/defaults/ImageComp";
import React from "react";
// import { API_COUNTER_TYPE } from "@/types";
// import { fetchCounterValues } from "@/lib/common/api";

function AboutOurTool() {
  const shadow =
    "shadow-[5.611px_11.221px_16.832px_5.611px_rgba(238, 238, 238, 0.57)]";

  const { ref, inView } = useInView({
    triggerOnce: true, // run only the first time it comes into view
    threshold: 0.1, // how much of it must be visible
  });

  const style = {
    borderRadius: "14px",
    border: "0.8px solid #F3E8FF",
    background:
      "linear-gradient(135deg, #FFF 0%, rgba(250, 245, 255, 0.00) 100%)",
  };

  const counter = [
    {
      id: 1,
      label: "Ports",
      value: 500,
      icon: "/sourcing-compass/port.webp",
    },
    {
      id: 2,
      label: "Categories",
      // value: counterValues?.total_industries,
      value: 3000,
      icon: "/sourcing-compass/catogories.webp",
    },
    {
      id: 1,
      label: "Countries",
      // value: counterValues?.total_countries,
      value: 150,
      icon: "/sourcing-compass/country.webp",
    },
  ];

  return (
    <>
      <section>
        <div className="stn-pad-x grid xl:grid-cols-2 gap-4">
          <div>
            <ImageComp
              src={"/sourcing-compass/about.webp"}
              alt="About us Sourcing Compass"
              width={500}
              height={500}
              customClassName={`w-full h-full rounded ${shadow}`}
              defaultImageClassName={`w-full h-full object-contain`}
            />
          </div>
          <div>
            <h2 className="stn-h2 text-purple-1">About Our Tool</h2>
            <p className="text-justify leading-8">
              <strong>Sourcing Compass</strong> is an end-to-end sourcing
              intelligence platform that gives organizations complete visibility
              into true landed costs across global supply chains. It brings
              together tariffs, freight, logistics, taxes, and port handling
              charges to deliver clear, comparable cost insights—helping
              procurement teams choose the best sourcing options.
            </p>
            <p className="text-justify leading-8">
              Designed for real-world procurement needs, Sourcing Compass
              consolidates fragmented data, highlights hidden cost drivers, and
              uncovers optimization opportunities. It turns supply chain
              complexity into clarity, enabling teams to improve cost
              efficiency, agility, and resilience across sourcing operations.
            </p>
            <div className="flex gap-2 flex-wrap max-md:flex-col justify-between mt-2 max-xl:mt-4">
              {counter.map((count, index) => {
                const { label, value, icon } = count;
                return (
                  <div
                    key={index}
                    ref={ref}
                    style={style}
                    className="p-4 flex gap-4"
                  >
                    <ImageComp src={icon} alt={label} />
                    <div>
                      <Counter
                        target={value}
                        duration={1000}
                        content="+"
                        active={inView}
                      />
                      <p className="text-black-2">{label}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutOurTool;

// const [counterValues, setCounterValues] =
//   React.useState<API_COUNTER_TYPE | null>(null);

// React.useEffect(() => {
//   fetchCounterValues()
//     .then((res) => setCounterValues(res.data))
//     .catch((err) => {
//       setCounterValues(null);
//       return err;
//     });
// }, []);
