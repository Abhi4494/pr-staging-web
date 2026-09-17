"use client";

import { ResponsiveLine } from "@nivo/line";

// Values read back off the Figma export's rendered SVG path coordinates
// (converted via its own y-axis scale: y=235 -> $1200, y=5 -> $1800), with
// Jun/Jul pinned to the exact figures the regional price table below shows
// for the same four markets.
const SERIES = [
  {
    id: "China",
    color: "#7847dc",
    data: [
      { x: "Jan 2026", y: 1290 },
      { x: "Feb 2026", y: 1340 },
      { x: "Mar 2026", y: 1410 },
      { x: "Apr 2026", y: 1520 },
      { x: "May 2026", y: 1490 },
      { x: "Jun 2026", y: 1565.83 },
      { x: "Jul 2026", y: 1438.4 },
    ],
  },
  {
    id: "Germany",
    color: "#ba99ff",
    data: [
      { x: "Jan 2026", y: 1420 },
      { x: "Feb 2026", y: 1470 },
      { x: "Mar 2026", y: 1540 },
      { x: "Apr 2026", y: 1630 },
      { x: "May 2026", y: 1610 },
      { x: "Jun 2026", y: 1686.83 },
      { x: "Jul 2026", y: 1572.03 },
    ],
  },
  {
    id: "India",
    color: "#5e49ec",
    data: [
      { x: "Jan 2026", y: 1390 },
      { x: "Feb 2026", y: 1445 },
      { x: "Mar 2026", y: 1510 },
      { x: "Apr 2026", y: 1620 },
      { x: "May 2026", y: 1595 },
      { x: "Jun 2026", y: 1653.83 },
      { x: "Jul 2026", y: 1545.21 },
    ],
  },
  {
    id: "USA",
    color: "#32c08b",
    data: [
      { x: "Jan 2026", y: 1480 },
      { x: "Feb 2026", y: 1530 },
      { x: "Mar 2026", y: 1590 },
      { x: "Apr 2026", y: 1680 },
      { x: "May 2026", y: 1660 },
      { x: "Jun 2026", y: 1720.83 },
      { x: "Jul 2026", y: 1625.89 },
    ],
  },
];

const AXIS_COLOR = "#ba99ff";

export default function PriceChart() {
  return (
    <>
    <div className="p-5 md:p-6 rounded-2xl bg-dark-purple-2 border border-purple-lg/15">
      <div className="relative w-full h-[300px]">
        <ResponsiveLine
          data={SERIES}
          margin={{ top: 10, right: 10, bottom: 40, left: 55 }}
          xScale={{ type: "point" }}
          yScale={{ type: "linear", min: 1200, max: 1800, stacked: false }}
          colors={{ datum: "color" }}
          lineWidth={2}
          pointSize={6}
          pointColor={{ from: "color" }}
          pointBorderWidth={0}
          enableGridX={true}
          enableGridY={true}
          gridYValues={[1200, 1350, 1500, 1650, 1800]}
          axisTop={null}
          axisRight={null}
          axisBottom={{
            tickSize: 0,
            tickPadding: 8,
            format: (v: string) => v.replace(" 2026", ""),
          }}
          axisLeft={{
            tickSize: 0,
            tickPadding: 8,
            tickValues: [1200, 1350, 1500, 1650, 1800],
            format: (v: number) => `$${v}`,
          }}
          animate={false}
          useMesh
          theme={{
            text: { fill: AXIS_COLOR, fontSize: 11, fontFamily: "inherit" },
            axis: {
              ticks: { text: { fill: AXIS_COLOR, fontSize: 11 } },
              domain: { line: { stroke: "rgba(186,153,255,0.2)" } },
            },
            grid: { line: { stroke: "rgba(186,153,255,0.1)", strokeDasharray: "3 3" } },
            tooltip: {
              container: {
                background: "#1e0143",
                color: "#fff",
                fontSize: 12,
              },
            },
          }}
          legends={[]}
        />
      </div>

      <ul className="flex items-center justify-center gap-4 flex-wrap text-xs mt-1">
        {SERIES.map((s) => (
          <li key={s.id} className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ background: s.color }}
            />
            <span style={{ color: s.color }}>{s.id}</span>
          </li>
        ))}
      </ul>
    </div>

    <p className="ptv2-mono text-xs mt-3 text-center text-purple-lg/40">
      Source: Procurement Resource · Data is indicative. Refresh quarterly.
    </p>
    </>
  );
}
