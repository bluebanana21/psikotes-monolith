import AdminLayout from "@/layout/AdminLayout";
import Chart from "@/components/chart";
import ChartWrapper from "@/components/chartwrapper";
import Breadcrums from "@/components/breadcrumbs";
import { div } from "framer-motion/client";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { useEffect } from "react";

const Superuser = () => {
  const { setBreadcrumbs } = useBreadcrumb();

  useEffect(() => {
    setBreadcrumbs([
      {label: "User table", path: "/super-admin/super-user"}
    ]);
  }, [setBreadcrumbs]);
  
  return (

    <div className="h-full flex flex-col gap-1 p-1">
      <div className="">
        <input type="text" placeholder="Type here" className="input" />
        <button className="btn btn-normal ml-5 rounded-2xl">Send</button>
      </div>
      <div className="card card-border h-auto bg-base-100 flex min-w-250 max-w-340 ">
        <div className="card-body">
          <div className="overflow-x-auto">
            <table className="table">
              {/* head */}
              <thead>
                <tr>
                  <th></th>
                  <th>Name</th>
                  <th>Status</th>
                  <th>Waktu</th>
                  <th>Modul 1-Score</th>
                  <th>Modul 2-Score</th>
                  <th>Modul 3-Score</th>
                  <th>Modul 4-Score</th>
                </tr>
              </thead>
              <tbody>
                {/* row 1 */}
                <tr>
                  <th>1</th>
                  <td>Cy Ganderton</td>
                  <td>Quality Control Specialist</td>
                  <td>Blue</td>
                  <td>100</td>
                </tr>
                {/* row 2 */}
                <tr className="hover:bg-base-300">
                  <th>2</th>
                  <td>Hart Hagerty</td>
                  <td>Desktop Support Technician</td>
                  <td>Purple</td>
                  <td>23</td>
                </tr>
                {/* row 3 */}
                <tr>
                  <th>3</th>
                  <td>Brice Swyre</td>
                  <td>Tax Accountant</td>
                  <td>Red</td>
                  <td>59</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Superuser;
