import ImageComp from "../../common/defaults/ImageComp";
import { aboutData } from "./SpendData";

function AboutToolSection() {

    const data = aboutData;

  return (
    <section className="pt-14">
      <div className="stn-pad-x space-y-8 md:space-y-12">
        <div className="flex flex-col md:flex-row gap-4 md:gap-0 justify-between">
          <div className="basis-[40%]">
            <h2 className="stn-h2 text-purple-1">Spend Analytics Tool - Unlock Smarter Spend Decisions</h2>
          </div>
          <div className="space-y-6 text-black-1 basis-[60%]">
            <p>
              Our Spend Analytics Tool helps organizations gain full visibility
              into their spend by consolidating procurement, supplier, and
              category data into one interactive dashboard. By using advanced
              data models and automated integration, the tool highlights cost
              drivers, savings opportunities, supplier risks, and compliance
              gaps.
            </p>
            <p>
              Whether you want to cut costs, benchmark suppliers, or optimize
              category strategies, our tool transforms raw spend data into
              actionable insights—empowering procurement, finance, and
              leadership teams to make smarter, faster, and more confident
              decisions. 
            </p>
          </div>
        </div>
        <div className="flex gap-6 flex-col md:flex-row">
          {data.map((item, index) => {
            return (
              <div key={index} className={"rounded-3xl flex w-full h-full min-h-[200px] md:min-h-[150px] lg:min-h-[200px] xl:min-h-[250px] justify-end items-end"}
              style={{
                background: item.color
              }}>
                <ImageComp
                  src={item.icon}
                  width={500}
                  height={500}
                  alt={item.altText}
                  defaultClassName="rounded-3xl relative w-[90%] h-auto"
                //   defaultImageClassName="w-full h-full "
                customImageClassName="aspect-[895/498] object-left"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default AboutToolSection;
