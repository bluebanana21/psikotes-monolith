import { memo } from "react";
import Chart from "./chart";

type chartWrapperProps = {
  dsCount: number,
  diCount: number,
  tdCount: number,
  period: string
}

const CHART_HEIGHT = 320;

const ChartWrapper = memo(({ dsCount, diCount, tdCount, period }: chartWrapperProps) => {
  return (
    <div className="w-full" style={{ height: CHART_HEIGHT }}>
      <Chart
        dsCount={dsCount}
        diCount={diCount}
        tdCount={tdCount}
        period={period}
        height={CHART_HEIGHT}
      />
    </div>
  );
});

export default ChartWrapper;
