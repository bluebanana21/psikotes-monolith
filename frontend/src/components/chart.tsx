// @ts-nocheck
import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

type ChartProps = {
  height?: number;
};

const data = [
  { bulan: "Jan", peminjaman: 30, pengembalian: 20 },
  { bulan: "Feb", peminjaman: 50, pengembalian: 40 },
  { bulan: "Mar", peminjaman: 45, pengembalian: 25 },
  { bulan: "Apl", peminjaman: 45, pengembalian: 25 },
  { bulan: "Mar", peminjaman: 34, pengembalian: 25 },
  { bulan: "Mar", peminjaman: 45, pengembalian: 25 },
  { bulan: "Mar", peminjaman: 45, pengembalian: 25 },
];


export default function Chart({ height }: ChartProps) {
  const chartHeight = height && height > 0 ? Math.floor(height) : 320;

  return (
    <ResponsiveContainer width="100%" height={chartHeight}>
      <LineChart data={data} margin={{ top: 16, right: 24, bottom: 8, left: 16 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis dataKey="bulan" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="peminjaman" stroke="#6366F1" />
        <Line type="monotone" dataKey="pengembalian" stroke="#10B981" />
      </LineChart>
    </ResponsiveContainer>
  );
}
