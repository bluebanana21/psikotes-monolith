import { memo } from "react";
import Chart from "./chart";

const CHART_HEIGHT = 320;

const ChartWrapper = memo(() => {
  return (
    <div className="w-full" style={{ height: CHART_HEIGHT }}>
      <Chart height={CHART_HEIGHT} />
    </div>
  );
});

export default ChartWrapper;
