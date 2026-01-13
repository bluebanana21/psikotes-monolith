import TableData from "@/components/tables";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import type { modulType, responseType } from "@/interfaces/interfaces";
import { div, head, header } from "framer-motion/client";
import { useEffect, useState } from "react";

const superModul = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const [modulResponse, setModulResponse] = useState<responseType>();

  useEffect(() => {
    fetch("http://localhost:3005/api/get-module/")
      .then((res) => res.json())
      .then((data) => {
        setModulResponse(data);
      })
      .catch((error) => console.error(`error fetching clients${error}`));
  });

  var modulData = modulResponse?.data?.map((modul: modulType) => ({
    id: modul.id,
    title: modul.title,
    desc: modul.description,
    tujuanAssessment: modul.tujuanAssessment,
    elemOFMeasurement: modul.elemOfMeasurement,
    measuredCapabilities: modul.measuredCapabilities,
    waktuPengerjaan: modul.waktuPengerjaan,
    jumlahSoal: modul.jumlahSoal,
    quizId: modul.quizId,
  }));

  function editData(id: any, clientName: any): void {
    throw new Error("Function not implemented.");
  }

  if (!modulResponse) {
    return <div>Modules not found</div>;
  }

  return (
    <div>
      <TableData
        title="Modul"
        data={modulData}
        columns={[
          { header: "title", accessor: "title" },
          { header: "description", accessor: "desc" },
          { header: "waktu pengerjaan", accessor: "waktuPengerjaan" },
          { header: "jumlah soal", accessor: "jumlahSoal" },
          { header: "quiz id", accessor: "quizId" },
        ]}
        onSearch={function (value: string): void {
          throw new Error("Function not implemented.");
        }}
        rowActions={(row) => {
          <>
            <button
              className="btn btn-outline btn-sm btn-info"
              onClick={() => console.log("test")}
            >
              View
            </button>
          </>;
        }}
      />
    </div>
  );
};

export default superModul;
