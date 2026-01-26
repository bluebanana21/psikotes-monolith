// @ts-nocheck
import React, { useEffect, useRef, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
} from "recharts";
import { useBreadcrumb } from "../context/breadcrumbContext";
type chartWrapperProps = {};
type ChartProps = {
  height?: number;
  dsCount: number;
  diCount: number;
  tdCount: number;
  period: string;
};

export default function Chart({
  height,
  dsCount,
  diCount,
  tdCount,
  period,
}: ChartProps) {
  const colors = ["#008000", "#FFDD1A", "#FF211A"];
  const data = [
    { Name: "Disarankan", count: dsCount },
    { Name: "Dipertimbangkan", count: diCount },
    { Name: "Tidak dipertimbangkan", count: tdCount },
  ];

  const { setBreadcrumbs } = useBreadcrumb();

  const testData = 1;

  const chartHeight = height && height > 0 ? Math.floor(height) : 320;

  return (
    <ResponsiveContainer width="100%" height={chartHeight}>
      <BarChart
        data={data}
        margin={{ top: 16, right: 24, bottom: 8, left: 16 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="Name" />
        <YAxis />
        <Tooltip />
        <Bar dataKey={"count"} fill="#008000">
          {data.map((_entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[index % 20]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
