import AdminLayout from "@/layout/AdminLayout";
import TableData from "@/components/tables";
import { motion } from "framer-motion";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { label, path } from "framer-motion/client";

const Survey = () => {
    const navigate = useNavigate();
    const { setBreadcrumbs } = useBreadcrumb();

    useEffect(() => {
        setBreadcrumbs([
            { label: "Survey", path: "/super-admin/super-survey"}
        ]);
    }, [setBreadcrumbs]);

    const UserData = [
    { id: 1, name: "Yua", status: "Selesai", waktu: "10:30", modul1: 85, modul2: 90},
    { id: 2, name: "Raditya", status: "Proses", waktu: "09:00",  modul1: 85, modul2: 94 },
  ];
  
  return (
    <TableData
      title="Survey Data"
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
                row.status === "Selesai" ? "badge-success" : "badge-neutral"
              }`}
            >
              {row.status}
            </span>
          ),
        },
        { header: "Waktu selesai", accessor: "waktu"},
        { header: "Modul 1 - Skor", accessor: "modul1" },
        { header: "Modul 2 - Skor", accessor: "modul2" },
        {
            header: "Aksi",
            render: (row) => (
                <button
                className="btn btn-sm btn-outline btn-info"
                onClick={() => navigate(`/super-admin/survey/${row.id}`)}
                >
                    Lihat Hasil
                </button>
            )
        }
      ]}/>
  );
} 

export default Survey;
