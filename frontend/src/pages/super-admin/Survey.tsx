import AdminLayout from "@/layout/AdminLayout";
import TableData from "@/components/tables";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import * as XLSX from 'xlsx';

interface responseType {
  success: string;
  message: string;
  data: [fuck];
}

interface fuck {
  id: number;
  name: string;
  email: string;
  password: string;
  jenisKelamin: string;
  education: string
  DoB: Date,
  PoB: string,
  role: string,
  status: string,
  userId: number,
  G: number,
  L: number,
  I: number,
  T: number,
  V: number,
  S: number,
  R: number,
  D: number,
  C: number,
  E: number,
  N: number,
  A: number,
  P: number,
  X: number,
  B: number,
  O: number,
  Z: number,
  K: number,
  F: number,
  W: number,
  keterangan: string,
  resultId: number,
  testDate: Date,
  jumlahBenar: number,
  description: string,
  IQscore: number,
  scale: number
}

const Survey = () => {
  const [scoresResponse, setScoresResponse] = useState<responseType>()
  const navigate = useNavigate();
  const { setBreadcrumbs } = useBreadcrumb();

  useEffect(() => {
    setBreadcrumbs([
      { label: "Survey", path: "/super-admin/super-survey" }
    ]);

    fetch(`http://localhost:3005/api/get-user-scores`).then((res) => res.json()).then((data) => { setScoresResponse(data) }).catch(error => console.error(`error fetching clients ${error}`));
  }, [setBreadcrumbs]);

  const UserDataTest: any = scoresResponse?.data?.map((scores: fuck) => ({
    id: scores.id, userId: scores.userId, name: scores.name, modul1Status: (scores.G === null ? 'No Score' : 'Done'), modul2Status: (scores.resultId === null ? 'No Score' : 'Done'), keterangan: scores.keterangan
  }));

  const handleExport = () => {
    console.log(UserDataTest)
    var wb = XLSX.utils.book_new(),
      ws = XLSX.utils.json_to_sheet(UserDataTest)

    XLSX.utils.book_append_sheet(wb, ws, "MySheet1");

    XLSX.writeFile(wb, "MyExcel.xlsx")
  }

  if (!scoresResponse) {
    return <div>No test scores submitted yet</div>
  }

  return (
    <div>
      <button className="btn btn-outline btn-sm btn-info" onClick={handleExport}>
        Export to Excel
      </button>
      <TableData
        title="Survey Data"
        searchable
        onSearch={(v) => console.log("search:", v)}
        data={UserDataTest}
        columns={[
          { header: "Id", accessor: "id" },
          { header: "user Id", accessor: "userId" },


          { header: "Nama", accessor: "name" },
          {
            header: "Modul 1 Status", accessor: "modul1Status",
            render: (row) => (
              <span
                className={`badge ${row.modul1Status === "Done" ? "badge-success" : "badge-neutral"
                  }`}
              >
                {row.modul1Status}
              </span>
            ),
          },
          {
            header: "Modul 1 Status", accessor: "modul2Status",
            render: (row) => (
              <span
                className={`badge ${row.modul2Status === "Done" ? "badge-success" : "badge-neutral"
                  }`}
              >
                {row.modul2Status}
              </span>
            ),
          },
          {
            header: "Keterangan", accessor: 'keterangan'
          },
          {
            header: "Aksi",
            render: (row) => (
              <button
                className="btn btn-sm btn-outline btn-info"
                onClick={() => navigate(`/TableForExp/${row.userId}`)}
              >
                Lihat Hasil
              </button>
            )
          }
        ]} />
    </div>

  );
}

export default Survey;
