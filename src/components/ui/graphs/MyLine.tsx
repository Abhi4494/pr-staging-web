"use client";
import { ResponsiveLine } from "@nivo/line";
import { ComponentProps } from "react";

interface LineChartProps
  extends Omit<Partial<ComponentProps<typeof ResponsiveLine>>, "data"> {
  data: NonNullable<ComponentProps<typeof ResponsiveLine>["data"]>;
}

const LineGraph = ({ data, ...rest }: LineChartProps) => {
  return (
    <div className="relative w-full pb-[40%]">
      <div className="absolute inset-0">
        <ResponsiveLine data={data} {...rest} />
      </div>
    </div>
  );
};

export default LineGraph;

// margin={{ top: 50, right: 110, bottom: 50, left: 60 }}
// yScale={{
//   type: "linear",
//   min: "auto",
//   max: "auto",
//   stacked: true,
//   reverse: false,
// }}
// axisBottom={{ legend: "transportation", legendOffset: 36 }}
// axisLeft={{ legend: "count", legendOffset: -40 }}
// pointSize={10}
// pointColor={{ theme: "background" }}
// pointBorderWidth={2}
// pointBorderColor={{ from: "seriesColor" }}
// pointLabelYOffset={-12}
// enableTouchCrosshair={true}
// useMesh={true}
// legends={[
//   {
//     anchor: "bottom-right",
//     direction: "column",
//     translateX: 100,
//     itemWidth: 80,
//     itemHeight: 22,
//     symbolShape: "circle",
//   },
// ]}

// type DataPoint = { x: string | number; y: number };
// type LineData = { id: string; color?: string; data: DataPoint[] };

// type Props = {
//   data: LineData[];
// };
