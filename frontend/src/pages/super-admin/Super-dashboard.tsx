import AdminLayout from "@/layout/AdminLayout";
import Chart from "@/components/chart";
import ChartWrapper from "@/components/chartwrapper";
import { div } from "framer-motion/client";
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

      <div className="flex gap-6">
        {[...Array(5)].map((_, i) => (
          <div 
          key={i}
          className="card card-border flex-1 bg-base-100 h-32"
          >
            <div className="card-body">
              <h2 className="card-title">card {i + 1}</h2>
              <p>A Card</p>
            </div>
          </div>
        ))}
      </div>

      <div className="h-full flex gap-6">
        <div className="card card-border bg-base-100 w-1/2 h-full">
          <div className="card-body">
            <ChartWrapper />
          </div>
        </div>
        <div className="card card-border bg-base-100 flex-[2]"> 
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
        </div>
      </div>
    </div>
  );
};

export default SuperDashboard;
