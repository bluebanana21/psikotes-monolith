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
} from "recharts";
import { useBreadcrumb } from "@/context/breadcrumbContext";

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
  const { setBreadcrumbs } = useBreadcrumb();
  const [scoresResponse, setScoresResponse] = useState<responseType>();
  const [DSCount, setDSCOunt] = useState<any>();
  const [DICount, setDICount] = useState<any>();
  const [TDCount, setTDCount] = useState<any>();
  const wsRef = useRef<WebSocket | null>(null)

  useEffect(() => {
    setBreadcrumbs([
      { label: "Dashboard", path: "/super-admin/super-dashboard" }
    ]);

    fetch(`http://localhost:3005/api/get-user-scores`)
      .then((res) => res.json())
      .then((data) => { setScoresResponse(data) })
      .catch(error => console.error(`error fetching clients ${error}`));

    const ws = new WebSocket("ws://localhost:3005");
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("WebSocket connected");
      ws.send(JSON.stringify({ type: 'GET_INITIAL_DATA' }));
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        switch (data.type) {
          case 'USER_SCORES':
            setScoresResponse(data.payload);
            break;
          case 'INITIAL_DATA':
            setScoresResponse(data.payload.userScores);
            break;
          default:
            console.log(`Unknown message type: ${data.type}`);
            break;
        }
      } catch (error) {
        console.error(`error parsing websocket message: ${error}`);
      }
    };

    ws.onerror = (error) => {
      console.error(`WebSocket error: ${error}`);
    };

    ws.onclose = () => {
      console.log('websocket disconnected');
    };

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [setBreadcrumbs]);

  //  useEffect(() => {
  //    if (scoresResponse?.data) {
  //      const filtered = filterDataByDate(scoresResponse.data, dateFilter);
  //      setFilteredScores({ ...scoresResponse, data: filtered as [any] });
  //
  //      // Update counts based on filtered data
  //      const dsCount = countByKeterangan(filtered, 'Disarankan');
  //      const diCount = countByKeterangan(filtered, 'Dipertimbangkan');
  //      const tdCount = countByKeterangan(filtered, 'Tidak disarankan');
  //      const ciftCount = countCompletedTests(filtered, 'CIFT');
  //      const kostickCountValue = countCompletedTests(filtered, 'kostick');
  //
  //      setDSCOunt({ count: { "COUNT(*)": dsCount } });
  //      setDICount({ count: { "COUNT(*)": diCount } });
  //      setTDCount({ count: { "COUNT(*)": tdCount } });
  //    }
  //  }, [scoresResponse, dateFilter]);
  //


  const testData = 1;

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
