import ImageComp from "../../common/defaults/ImageComp";

function AboutOurTool() {

  return (
    <>
      <section>
        <div className="stn-pad-x grid md:grid-cols-2 gap-4">
          <div>
            <ImageComp
              src={"/sourcing-compass/about.webp"}
              alt="About us Sourcing Compass"
              width={500}
              height={500}
              customClassName="w-full h-full"
              customImageClassName="w-full h-full object-contain"
            />
          </div>
          <div>
            <h2 className="stn-h2 text-purple-1">About Our Tool</h2>
            <p className="text-justify leading-8">
              <strong>Sourcing Compass</strong> is an end-to-end sourcing intelligence platform
              that gives organizations complete visibility into true landed
              costs across global supply chains. It brings together tariffs,
              freight, logistics, taxes, and port handling charges to deliver
              clear, comparable cost insights—helping procurement teams choose
              the best sourcing options.
            </p>
            <p className="text-justify leading-8">
              Designed for real-world procurement needs, Sourcing Compass
              consolidates fragmented data, highlights hidden cost drivers, and
              uncovers optimization opportunities. It turns supply chain
              complexity into clarity, enabling teams to improve cost
              efficiency, agility, and resilience across sourcing operations.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutOurTool;
