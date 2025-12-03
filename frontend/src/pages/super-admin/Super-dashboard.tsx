import AdminLayout from "@/layout/AdminLayout";
import Chart from "@/components/chart";
import ChartWrapper from "@/components/chartwrapper";
import { motion } from "framer-motion";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { useEffect, useState } from "react";

interface responseType {
  success: string;
  message: string;
  data: [any];
}

const SuperDashboard = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const [scoresResponse, setScoresResponse] = useState<responseType>();
  const [kostickCount, setKostickCount] = useState<any>();
  const [CIFTCount, setCIFTCount] = useState<any>();


  useEffect(() => {
    setBreadcrumbs([
      { label: "Dashboard", path: "/super-admin/super-dashboard" }
    ]);

    fetch(`http://localhost:3005/api/get-user-scores`).then((res) => res.json()).then((data) => { setScoresResponse(data) }).catch(error => console.error(`error fetching clients ${error}`));

    fetch("http://localhost:3005/api/get-CIFT-count").then((res) => res.json()).then((data) => { setCIFTCount(data) }).catch(error => console.error(`error fetching clients ${error}`));


    fetch("http://localhost:3005/api/get-kostick-count").then((res) => res.json()).then((data) => { setKostickCount(data) }).catch(error => console.error(`error fetching clients ${error}`));
  }, [setBreadcrumbs]);

  return (
    <div className="h-full flex flex-col gap-5 z-30 p-1">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <motion.div
        layout
        className="flex gap-6"
        transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
      >
        {[...Array(3)].map((_, i) => (
          <motion.div
            layout
            key={i}
            className="card card-border flex-1 bg-base-100 h-32"
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
          >
            <div className="card-body">
              <h2 className="card-title">card {i + 1}</h2>
              <p>A Card</p>
            </div>
          </motion.div>
        ))}
        {
          <motion.div
            layout
            key={6}
            className="card card-border flex-1 bg-base-100 h-32"
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
          >
            <div className="card-body">
              <h2 className="card-title">Total CIFT finished</h2>
              <p>{CIFTCount?.count["COUNT(*)"]}</p>
            </div>
          </motion.div>
        }
        {
          <motion.div
            layout
            key={7}
            className="card card-border flex-1 bg-base-100 h-32"
            transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
          >
            <div className="card-body">
              <h2 className="card-title">Total kostick finished</h2>
              <p>{kostickCount?.count["COUNT(*)"]}</p>
            </div>
          </motion.div>
        }
      </motion.div>

      <motion.div
        layout
        className="h-full flex gap-6"
        transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
      >
        <motion.div
          layout
          className="card card-border bg-base-100 w-1/2 overflow-hidden"
          transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
        >
          <div className="card-body">
            <ChartWrapper />
          </div>
        </motion.div>
        <motion.div
          layout
          className="card card-border bg-base-100 flex-[2] overflow-hidden"
          transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
        >
          <div className="card-body overflow-x-auto">
            <div className="overflow-x-auto">
              <table className="table">
                {/* head */}
                <thead>
                  <tr>
                    <th></th>
                    <th>Name</th>
                    <th>Status</th>
                    <th>Waktu</th>
                  </tr>
                </thead>
                <tbody>
                  {scoresResponse?.data.map((scores: any) => (
                    <tr>
                      <td>{scores.id}</td>
                      <td>{scores.name}</td>
                      <td>{scores.G !== null && scores.resultId !== null ? 'Done' : 'in progress'}</td>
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
