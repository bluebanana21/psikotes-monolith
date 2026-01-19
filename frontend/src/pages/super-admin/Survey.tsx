import TableData from "@/components/tables";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import * as XLSX from "xlsx";
import type { responseType } from "@/interfaces/interfaces";

interface fuck {
  id: number;
  name: string;
  email: string;
  password: string;
  jenisKelamin: string;
  education: string;
  DoB: Date;
  PoB: string;
  role: string;
  status: string;
  positionId: number;
  clientId: number;
  userId: number;
  G: number;
  L: number;
  I: number;
  T: number;
  V: number;
  S: number;
  R: number;
  D: number;
  C: number;
  E: number;
  N: number;
  A: number;
  P: number;
  X: number;
  B: number;
  O: number;
  Z: number;
  K: number;
  F: number;
  W: number;
  keterangan: string;
  resultId: number;
  testDate: Date;
  jumlahBenar: number;
  description: string;
  IQscore: number;
  scale: number;
  timeToFinish: number;
}

const Survey = () => {
  const [scoresResponse, setScoresResponse] = useState<responseType>();
  const [clientResponse, setClientResponse] = useState<responseType>();
  const [positionResponse, setPositionResponse] = useState<responseType>();
  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();
  const { setBreadcrumbs } = useBreadcrumb();

  useEffect(() => {
    setBreadcrumbs([{ label: "Survey", path: "/super-admin/super-survey" }]);

    fetch(`http://localhost:3005/api/get-user-scores`)
      .then((res) => res.json())
      .then((data) => {
        setScoresResponse(data);
      })
      .catch((error) => console.error(`error fetching clients ${error}`));

    fetch(`http://localhost:3005/api/get-clients`)
      .then((res) => res.json())
      .then((data) => {
        setClientResponse(data);
      })
      .catch((error) => console.error(`error fetching clients ${error}`));

    fetch(`http://localhost:3005/api/get-positions`)
      .then((res) => res.json())
      .then((data) => {
        setPositionResponse(data);
      })
      .catch((error) => console.error(`error fetching clients ${error}`));
  }, [setBreadcrumbs]);

  const getClientName = (object: any, clientId: number) => {
    const selectedClient = object?.find((client: any) => client.id == clientId);
    return selectedClient ? selectedClient.clientName : null;
  };

  const getPositionName = (object: any, positionId: number) => {
    const selectedPosition = object?.find(
      (position: any) => position.id == positionId
    );
    return selectedPosition ? selectedPosition.positionName : null;
  };

  const modul1Score = (jumlahBenar: number) => {
    const score = (jumlahBenar / 50) * 100;
    return score;
  };

  const secondsToTime = (e: number) => {
    const m = Math.floor((e % 3600) / 60)
        .toString()
        .padStart(2, "0"),
      s = Math.floor(e % 60)
        .toString()
        .padStart(2, "0");

    return m + ":" + s;
    //return `${h}:${m}:${s}`;
  };

  const UserDataTest: any = scoresResponse?.data?.map((scores: fuck) => ({
    id: scores.id,
    userId: scores.userId,
    name: scores.name,
    position: getPositionName(positionResponse?.data, scores.positionId),
    client: getClientName(clientResponse?.data, scores.clientId),
    tgl_psikotes: new Date(scores.testDate).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "numeric",
      year: "numeric",
    }),
    lokasi: "",
    modul1Status: modul1Score(scores.jumlahBenar),
    modul2Status: scores.resultId === null ? "No Score" : "Finished",
    duration: secondsToTime(scores.timeToFinish),
    keterangan: scores.keterangan,
  }));

  const filteredUserData = UserDataTest?.filter((scores: any) => {
    if (!searchQuery) {
      return true;
    }

    const query = searchQuery.toLowerCase();

    return (
      scores.name.includes(query) ||
      scores.position?.toLowerCase().includes(query) ||
      scores.client?.toLowerCase().includes(query) ||
      scores.tgl_psikotes?.includes(query) ||
      scores.keterangan?.toLowerCase().includes(query)
    );
  });

  const handleExport = () => {
    console.log(UserDataTest);
    var wb = XLSX.utils.book_new(),
      ws = XLSX.utils.json_to_sheet(UserDataTest);

    XLSX.utils.book_append_sheet(wb, ws, "MySheet1");
    XLSX.writeFile(wb, "MyExcel.xlsx");
  };

  if (!scoresResponse) {
    return <div>No test scores submitted yet</div>;
  }

  return (
    <div>
      <button
        className="btn btn-outline btn-sm btn-info"
        onClick={handleExport}
      >
        Export to Excel
      </button>
      <TableData
        title="Survey Data"
        searchable
        onSearch={(query) => setSearchQuery(query)}
        data={filteredUserData}
        columns={[
          { header: "Id", accessor: "id" },
          { header: "Nama", accessor: "name" },
          { header: "posisi", accessor: "position" },
          { header: "Klien", accessor: "client" },
          { header: "Tgl Psikotes", accessor: "tgl_psikotes" },
          {
            header: "Score Psikotes 1",
            accessor: "modul1Status",
            render: (row) => <span>{row.modul1Status} / 100</span>,
          },
          {
            header: "Psikotes 2 Status",
            accessor: "modul2Status",
            render: (row) => (
              <span
                className={`badge ${
                  row.modul2Status === "Finished"
                    ? "badge-success"
                    : "badge-neutral"
                }`}
              >
                {row.modul2Status}
              </span>
            ),
          },
          {
            header: "Durasi Psikotes",
            accessor: "duration",
          },
          {
            header: "Keterangan",
            accessor: "keterangan",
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
            ),
          },
        ]}
      />
    </div>
  );
};

export default Survey;
