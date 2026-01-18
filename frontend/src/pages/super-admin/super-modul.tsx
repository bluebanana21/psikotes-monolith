import TableData from "@/components/tables";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import type { modulType, responseType } from "@/interfaces/interfaces";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const superModul = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const [modulResponse, setModulResponse] = useState<responseType>();
  const navigate = useNavigate();

  useEffect(() => {
    setBreadcrumbs([{ label: "Modul Data", path: "/super-admin/super-modul" }]);

    fetch("http://localhost:3005/api/get-module/")
      .then((res) => res.json())
      .then((data) => {
        setModulResponse(data);
      })
      .catch((error) => console.error(`error fetching clients${error}`));
  }, []);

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

  if (!modulResponse) {
    return <div>Modules not found</div>;
  }

  return (
    <div>
      <TableData
        title="Modul"
        data={modulData}
        columns={[
          { header: "id", accessor: "id" },
          { header: "title", accessor: "title" },
          { header: "description", accessor: "desc" },
          { header: "waktu pengerjaan", accessor: "waktuPengerjaan" },
          { header: "jumlah soal", accessor: "jumlahSoal" },
          { header: "quiz id", accessor: "quizId" },
        ]}
        onSearch={function (value: string): void {
          throw new Error("Function not implemented.");
        }}
        rowActions={(row) => (
          <>
            <button
              className="btn btn-outline btn-sm btn-info"
              onClick={() => navigate(`${row.id}`)}
            >
              Edit
            </button>
          </>
        )}
      />
    </div>
  );
};

export default superModul;
