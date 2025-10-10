import AdminLayout from "@/layout/AdminLayout";
import Chart from "@/components/chart";
import ChartWrapper from "@/components/chartwrapper";
import { motion } from "framer-motion";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { useEffect } from "react";

const SuperDashboard = () => {
  const { setBreadcrumbs } = useBreadcrumb();

  useEffect(() => {
    setBreadcrumbs([
      { label: "Dashboard", path: "/super-admin/super-dashboard"}
    ]);
  }, [setBreadcrumbs]);
  
  return (
    <div className="h-full flex flex-col gap-5 z-30 p-1">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p>Selamat </p>

      <motion.div
        layout
        className="flex gap-6"
        transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
      >
        {[...Array(5)].map((_, i) => (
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
                  {/* row 1 */}
                  <tr>
                    <th>1</th>
                    <td>Cy Ganderton</td>
                    <td>Quality Control Specialist</td>
                    <td>Blue</td>
                  </tr>
                  {/* row 2 */}
                  <tr className="hover:bg-base-300">
                    <th>2</th>
                    <td>Hart Hagerty</td>
                    <td>Desktop Support Technician</td>
                    <td>Purple</td>
                  </tr>
                  {/* row 3 */}
                  <tr>
                    <th>3</th>
                    <td>Brice Swyre</td>
                    <td>Tax Accountant</td>
                    <td>Red</td>
                  </tr>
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
