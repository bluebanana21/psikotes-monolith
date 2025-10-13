import AdminLayout from "@/layout/AdminLayout";
import Chart from "@/components/chart";
import ChartWrapper from "@/components/chartwrapper";
import Breadcrums from "@/components/breadcrumbs";
import TableData from "@/components/tables";
import { div, span } from "framer-motion/client";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { useEffect } from "react";

const Superuser = () => {
  const { setBreadcrumbs } = useBreadcrumb();

  useEffect(() => {
    setBreadcrumbs([
      {label: "User Data", path: "/super-admin/super-user"}
    ]);
  }, [setBreadcrumbs]);

  const UserData = [
    { id: 1, name: "Yua", status: "online", waktu: "10:30" },
    { id: 2, name: "Raditya", status: "offline", waktu: "09:00" },
  ];
  
  return (
    <TableData
      title="User Online"
      searchable
      onSearch={(v) => console.log("search:", v)} 
      data={UserData}
      columns={[
        { header: "#", render: (_, i) => i + i},
        { header: "Nama", accessor: "name"},
        {
          header: "Status",
          render: (row) => (
            <span
              className={`badge ${
                row.status === "online" ? "badge-success" : "badge-neutral"
              }`}
            >
              {row.status}
            </span>
          ),
        },
        { header: "waktu", accessor: "waktu"}
      ]}/>
  );
};

export default Superuser;
