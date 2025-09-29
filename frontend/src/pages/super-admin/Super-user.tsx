import AdminLayout from "@/layout/AdminLayout";
import Chart from "@/components/chart";
import ChartWrapper from "@/components/chartwrapper";
import { div } from "framer-motion/client";

const Superuser = () => {
  return (
    
    <div>
      <div className="">
        <input type="text" placeholder="Type here" className="input" />
        <button className="btn btn-normal ml-5 rounded-2xl">Send</button>
      </div>
      <div className="card card-border mt-10 bg-base-100 flex-1 min-w-250 max-w-340 h-100">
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
