import Icon from "@/components/svgs";
import { PCRReportListType } from "./PCRReportList";

type Props = {
  report: PCRReportListType;
};

function PCRReport({ report }: Props) {
  const { name, description, date, tags } = report;

  return (
    <>
      <div className="bg-white rounded-lg space-y-4">
        <h2 className="text-lg font-medium text-purple-1 hover:text-indigo-800">
          {name}
        </h2>
        <div className="text-black-2 text-base">{description}</div>
        {false && <div className="flex gap-2">
          <span className="flex gap-1 p-[4px_8px] bg-gray-1 backdrop-blur-[2px] rounded text-sm text-black-2">
            <Icon name="clock1" />
            {date}
          </span>
          {tags.map((tag, index) => (
            <span
              key={index}
              className="block p-[4px_8px] bg-gray-1 backdrop-blur-[2px] rounded text-sm text-black-2"
            >
              {tag}
            </span>
          ))}
        </div>}
      </div>
    </>
  );
}

export default PCRReport;
