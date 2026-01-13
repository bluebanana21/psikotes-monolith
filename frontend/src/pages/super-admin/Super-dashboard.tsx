import ChartWrapper from "@/components/chartwrapper";
import { motion } from "framer-motion";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { useEffect, useState, useRef } from "react";
import type { responseType } from "@/interfaces/interfaces";
import {
  PiCheckCircleLight,
  PiClipboardTextLight,
  PiUserCheckLight,
  PiUserFocusLight,
  PiUserMinusLight,
  PiUserPlusLight,
} from "react-icons/pi";

type DateFilter = "all" | "week" | "month" | "3months" | "6months";

const SuperDashboard = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const [scoresResponse, setScoresResponse] = useState<responseType>();
  const [filteredScores, setFilteredScores] = useState<responseType>();
  const [kostickCount, setKostickCount] = useState<any>();
  const [CIFTCount, setCIFTCount] = useState<any>();
  const [DSCount, setDSCOunt] = useState<any>();
  const [DICount, setDICount] = useState<any>();
  const [TDCount, setTDCount] = useState<any>();
  const [dateFilter, setDateFilter] = useState<DateFilter>("all");
  const wsRef = useRef<WebSocket | null>(null);

  const secondsToTime = (e: number) => {
    const m = Math.floor((e % 3600) / 60)
        .toString()
        .padStart(2, "0"),
      s = Math.floor(e % 60)
        .toString()
        .padStart(2, "0");

    return m + ":" + s;
  };

  // Function to filter data based on date range
  const filterDataByDate = (data: any[], filter: DateFilter) => {
    if (filter === "all") return data;

    const now = new Date();
    const filterDate = new Date();

    switch (filter) {
      case "week":
        filterDate.setDate(now.getDate() - 7);
        break;
      case "month":
        filterDate.setMonth(now.getMonth() - 1);
        break;
      case "3months":
        filterDate.setMonth(now.getMonth() - 3);
        break;
      case "6months":
        filterDate.setMonth(now.getMonth() - 6);
        break;
    }

    return data.filter((item: any) => {
      const itemDate = new Date(item.testDate);
      return itemDate >= filterDate;
    });
  };

  const countByKeterangan = (data: any[], keterangan: string) => {
    return data.filter((item: any) => item.keterangan === keterangan).length;
  };

  const countCompletedTests = (data: any[], testType: "CIFT" | "kostick") => {
    if (testType === "CIFT") {
      return data.filter((item: any) => item.resultId !== null).length;
    } else {
      return data.filter((item: any) => item.G !== null).length;
    }
  };

  // Apply filters whenever scoresResponse or dateFilter changes
  useEffect(() => {
    if (scoresResponse?.data) {
      const filtered = filterDataByDate(scoresResponse.data, dateFilter);
      setFilteredScores({ ...scoresResponse, data: filtered as [any] });

      // Update counts based on filtered data
      const dsCount = countByKeterangan(filtered, "Disarankan");
      const diCount = countByKeterangan(filtered, "Dipertimbangkan");
      const tdCount = countByKeterangan(filtered, "Tidak disarankan");
      const ciftCount = countCompletedTests(filtered, "CIFT");
      const kostickCountValue = countCompletedTests(filtered, "kostick");

      setDSCOunt({ count: { "COUNT(*)": dsCount } });
      setDICount({ count: { "COUNT(*)": diCount } });
      setTDCount({ count: { "COUNT(*)": tdCount } });
      setCIFTCount({ count: { "COUNT(*)": ciftCount } });
      setKostickCount({ count: { "COUNT(*)": kostickCountValue } });
    }
  }, [scoresResponse, dateFilter]);

  useEffect(() => {
    setBreadcrumbs([
      { label: "Dashboard", path: "/super-admin/super-dashboard" },
    ]);

    fetch(`http://localhost:3005/api/get-user-scores`)
      .then((res) => res.json())
      .then((data) => {
        setScoresResponse(data);
      })
      .catch((error) => console.error(`error fetching clients ${error}`));

    const ws = new WebSocket("ws://localhost:3005");
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("WebSocket connected");
      ws.send(JSON.stringify({ type: "GET_INITIAL_DATA" }));
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        switch (data.type) {
          case "USER_SCORES":
            setScoresResponse(data.payload);
            break;
          case "INITIAL_DATA":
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
      console.log("websocket disconnected");
    };

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [setBreadcrumbs]);

  const formatDate = (isoDate: string) => {
    const date = new Date(isoDate);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}-${month}-${year}`;
  };

  return (
    <div className="h-full flex flex-col gap-5 z-30 p-1">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Dashboard</h1>

        {/* Date Filter */}
        <div className="flex gap-2">
          <button
            onClick={() => setDateFilter("all")}
            className={`btn btn-sm ${
              dateFilter === "all" ? "btn-primary" : "btn-outline"
            }`}
          >
            All Time
          </button>
          <button
            onClick={() => setDateFilter("week")}
            className={`btn btn-sm ${
              dateFilter === "week" ? "btn-primary" : "btn-outline"
            }`}
          >
            This Week
          </button>
          <button
            onClick={() => setDateFilter("month")}
            className={`btn btn-sm ${
              dateFilter === "month" ? "btn-primary" : "btn-outline"
            }`}
          >
            This Month
          </button>
          <button
            onClick={() => setDateFilter("3months")}
            className={`btn btn-sm ${
              dateFilter === "3months" ? "btn-primary" : "btn-outline"
            }`}
          >
            3 Months
          </button>
          <button
            onClick={() => setDateFilter("6months")}
            className={`btn btn-sm ${
              dateFilter === "6months" ? "btn-primary" : "btn-outline"
            }`}
          >
            6 Months
          </button>
        </div>
      </div>

      <motion.div
        layout
        className="flex gap-6"
        transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
      >
        <motion.div
          layout
          key={1}
          className="card-ds flex-1 h-32 rounded-xl"
          transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
        >
          <div className="flex flex-col card-body justify-between p-4 ">
            <div className="flex items-start justify-between">
              <span className="card-title text-sm">User Disarankan</span>

              <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-black/5">
                <PiUserCheckLight className="w-5 h-5" />
              </div>
            </div>

            <div className="mt-2">
              <p className="text-2xl font-semibold leading-none">
                {DSCount?.count["COUNT(*)"]}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          layout
          key={2}
          className="card-di flex-1 h-32 rounded-xl"
          transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
        >
          <div className="flex flex-col card-body justify-between p-4 ">
            <div className="flex items-start justify-between">
              <span className="card-title text-sm">User Dipertimbangkan</span>

              <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-black/5">
                <PiUserPlusLight className="w-5 h-5" />
              </div>
            </div>

            <div className="mt-2">
              <p className="text-2xl font-semibold leading-none">
                {DICount?.count["COUNT(*)"]}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          layout
          key={3}
          className="card-td flex-1 h-32 rounded-xl"
          transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
        >
          <div className="flex flex-col card-body justify-between p-4 ">
            <div className="flex items-start justify-between">
              <span className="card-title text-sm">User tidak Disarankan</span>

              <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-black/5">
                <PiUserMinusLight className="w-5 h-5" />
              </div>
            </div>

            <div className="mt-2">
              <p className="text-2xl font-semibold leading-none">
                {TDCount?.count["COUNT(*)"]}
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          layout
          key={4}
          className="card card-border flex-1 bg-base-100 h-32 rounded-xl"
          transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
        >
          <div className="flex flex-col card-body justify-between p-4 ">
            <div className="flex items-start justify-between">
              <span className="card-title text-sm">Finish CFIT</span>

              <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-black/5">
                <PiClipboardTextLight className="w-5 h-5" />
              </div>
            </div>

            <div className="mt-2">
              <p className="text-2xl font-semibold leading-none">
                {CIFTCount?.count["COUNT(*)"]}
              </p>
            </div>

            <span className="text-sm opacity-60">completed</span>
          </div>
        </motion.div>

        <motion.div
          layout
          key={5}
          className="card card-border flex-1 bg-base-100 h-32 rounded-xl"
          transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
        >
          <div className="flex flex-col card-body justify-between p-4 ">
            <div className="flex items-start justify-between">
              <span className="card-title text-sm">Finish Kostick</span>

              <div className="w-8 h-8 flex items-center justify-center rounded-lg bg-black/5">
                <PiClipboardTextLight className="w-5 h-5" />
              </div>
            </div>

            <div className="mt-2">
              <p className="text-2xl font-semibold leading-none">
                {kostickCount?.count["COUNT(*)"]}
              </p>
            </div>

            <span className="text-sm opacity-60">completed</span>
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        layout
        className="h-full flex gap-6"
        transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
      >
        <motion.div
          layout
          className="card card-border bg-base-100 w-150 overflow-hidden"
          transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
        >
          <div className="card-body">
            <ChartWrapper
              dsCount={DSCount?.count["COUNT(*)"]}
              diCount={DICount?.count["COUNT(*)"]}
              tdCount={TDCount?.count["COUNT(*)"]}
              period={dateFilter}
            />
          </div>
        </motion.div>

        <motion.div
          layout
          className="card card-border bg-base-100 flex-[1] w-1/2 overflow-hidden"
          transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
        >
          <div className="card-body overflow-x-auto">
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th></th>
                    <th>Name</th>
                    <th>Status</th>
                    <th>Waktu</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredScores?.data.map((scores: any) => (
                    <tr key={scores.id}>
                      <td>{scores.id}</td>
                      <td>{scores.name}</td>
                      <td>
                        {scores.G !== null && scores.resultId !== null
                          ? "Done"
                          : "in progress"}
                      </td>
                      <td>
                        {scores.timeToFinish
                          ? secondsToTime(scores.timeToFinish)
                          : "-"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SuperDashboard;
