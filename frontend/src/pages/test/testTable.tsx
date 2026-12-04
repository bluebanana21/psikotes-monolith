import { useEffect, useRef, useState } from "react";
import KemampuanNSikap from "../../components/KU_SK_table";
import ManajerialNPribadian from "../../components/AS_K_table";
import jsPDF from "jspdf";
import html2canvas from "html2canvas-pro";
import "./TableExport.css"; // Import the CSS file
import { useQuery } from "@tanstack/react-query";
import Select from "react-select";
import { evaluate } from "../../types/evaluation";
import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa6";

const getUserR = (userId: string) => {
  return useQuery({
    queryKey: ["user", userId],
    queryFn: async () => {
      const res = await fetch(`/api/get-users/${userId}`);

      if (!res.ok) {
        throw new Error("Failed to fetch user");
      }

      return await res.json();
    },
    enabled: !!userId,
  });
};

const getUserScore = (userId: string) => {
  return useQuery({
    queryKey: ["userScores"],
    queryFn: async () => {
      const res = await fetch(`/api/get-user-scores/${userId}`);
      return await res.json();
    },
    enabled: !!userId,
  });
};

const getPositionDetail = (id: any) => {
  return useQuery({
    queryKey: ["positionDetail", id],
    queryFn: async () => {
      // setFn(id);
      // const res = await fetch(`/api/get-position-detail/${secId ? secId : id}`);
      const res = await fetch(`/api/get-positions/${id}`);
      return await res.json();
    },
    enabled: !!id,
  });
};

const getClients = (id: any) => {
  return useQuery({
    queryKey: ["clients"],
    queryFn: async () => {
      const res = await fetch(`/api/get-clients/${id}`);
      return await res.json();
    },
    enabled: !!id,
  });
};

const getPositions = () => {
  return useQuery({
    queryKey: ["positions"],
    queryFn: async () => {
      const res = await fetch("/api/get-positions");
      return await res.json();
    },
  });
};

function getSafe(fn: any, defaultVal: any) {
  try {
    return fn();
  } catch (e) {
    return defaultVal;
  }
}

function TestTable() {
  const [infoSection, setInfoSection] = useState(false);
  const [buttonIsVisible, setButtonIsVisible] = useState(true);
  const [positionIdState, setPositionId] = useState<string>();
  const infoSectionRef = useRef(null);
  const { userId } = useParams();
  const navigate = useNavigate();

  if (!userId) {
    return <div>User ID not found</div>; // Or <Navigate to="/404" />
  }

  const { data: userR, isLoading: userLoading } = getUserR(userId.toString());
  console.log("user: ", userR);
  const { data: scoresR, isLoading: scoresLoading } = getUserScore(
    userId.toString(),
  );

  const positionId = userR?.data?.positionId;

  useEffect(() => {
    if (!positionId) return;
    console.log("PositionId: ", positionId);
    setPositionId(positionId);
  }, [positionId]);

  console.log("positionId state: ", positionIdState);
  const clientId = userR?.data?.clientId;

  const { data: positionCondR, isLoading: condLoading } = getPositionDetail(
    positionIdState,
    // positionId,
  );

  const { data: positions, isLoading: positionsLoading } = getPositions();

  const { data: clientR, isLoading: clientLoading } = getClients(clientId);

  var userScores: any = scoresR?.data;
  if (
    userLoading ||
    scoresLoading ||
    clientLoading ||
    positionsLoading ||
    condLoading
  ) {
    return <h1>Loading...</h1>;
  }

  console.log(
    `userId: ${userId}\npositionData: ${JSON.stringify(positionCondR)}\nscores: ${JSON.stringify(userScores)}`,
  );

  if (!positionCondR) return;

  const assessment = evaluate(userId, positionCondR, userScores);

  console.log("Assessment thing: ", assessment);

  const handleOnExport = async () => {
    setButtonIsVisible(false);
    setInfoSection(true);
    console.log("exporting ...");
    const page1 = document.querySelector("#page1") as HTMLElement;
    const page2 = document.querySelector("#page2") as HTMLElement;

    if (!page1 || !page2) {
      console.error("Pages not found");
      setInfoSection(false);
      setButtonIsVisible(true);

      return;
    }

    try {
      const pdf = new jsPDF("p", "mm", "a4");
      const imgWidth = 210;
      const pageHeight = 297;

      const canvas1 = await html2canvas(page1, {
        scale: 2,
        useCORS: true,
        logging: true,
        backgroundColor: "#ffffff",
      });

      const imgData1 = canvas1.toDataURL("image/png");
      const imgHeight1 = (canvas1.height * imgWidth) / canvas1.width;

      pdf.addImage(imgData1, "PNG", 0, 0, imgWidth, imgHeight1);

      pdf.addPage();

      const canvas2 = await html2canvas(page2, {
        scale: 2,
        useCORS: true,
        logging: true,
        backgroundColor: "#ffffff",
      });

      const imgData2 = canvas2.toDataURL("image/png");
      const imgHeight2 = (canvas2.height * imgWidth) / canvas2.width;

      pdf.addImage(imgData2, "PNG", 0, 0, imgWidth, imgHeight2);
      pdf.save(`psikogram-${userR?.data.name}.pdf`);

      console.log("PDF exported successfully");
    } catch (error) {
      console.error("Error generating PDF: ", error);
    } finally {
      setButtonIsVisible(true);

      setInfoSection(false);
    }
  };

  console.log("userscores: ", userScores);
  var scoreStandards: any = positionCondR?.data;
  console.log("scoreStandards: ", scoreStandards);
  const positionName = scoreStandards?.positionName;
  // const scale = scoresR?.data?.scale;

  // const { scoresR.data.scale, ...rest } = userScores;

  const usersBirthDay = new Date(userR?.data?.DoB);
  const formattedBirthDay = usersBirthDay.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const testDate = new Date(scoresR?.data?.testDate);
  const formattedTestDate = testDate.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  console.log("positioons", positions.data);

  const newPObj = positions.data;

  console.log("new p object", newPObj);
  const mapped = newPObj.map(
    (p: any) => new Object({ value: p.id, label: p.positionName }),
  );
  console.log("new p object", mapped);
  console.log(
    "mapped: ",
    mapped.find((e: any) => e.value == 1),
  );

  return (
    <div className="justify-center items-center">
      <div className="">
        <div
          className="p-6 button-container flex justify-between"
          style={{ marginBottom: "20px" }}
        >
          <div className="flex flex-row gap-4">
            <button
              type="button"
              className="btn btn-default"
              onClick={() => navigate("/super-admin/report")}
            >
              <FaArrowLeft />
            </button>
            {buttonIsVisible ? (
              <button onClick={handleOnExport} className="export-button">
                Export to PDF
              </button>
            ) : (
              <div className="text-center">
                <p>Generating PDF...</p>
              </div>
            )}
          </div>

          <Select
            isSearchable={true}
            options={mapped}
            defaultValue={mapped.find((e: any) => e.value == positionIdState)}
            onChange={(e: any) => {
              setPositionId(e.value);
            }}
          />
        </div>
        <div id="page1" className="psikogram-container">
          <div className="mb-4 flex border-8 border-solid border-violet-300 items-center justify-center font-extrabold rounded-2xl p-4 text-violet-300">
            RAHASIA
          </div>
          <div className="text-center">
            <h1 className="title">PSIKOGRAM</h1>
          </div>
          <div className="info-section flex justify-between">
            <table className="info-table">
              <tbody>
                <tr>
                  <td className="info-label">Nama</td>
                  <td className="info-value">
                    : {userR?.data.name} ( {userR?.data.jenisKelamin} )
                  </td>
                </tr>
                <tr>
                  <td className="info-label">Tempat/Tgl. Lahir</td>
                  <td className="info-value">
                    : {userR?.data.PoB ? userR?.data.PoB : "-"},{" "}
                    {formattedBirthDay}
                  </td>
                </tr>
                <tr>
                  <td className="info-label">Tanggal Psikotes</td>
                  <td className="info-value">: {formattedTestDate}</td>
                </tr>
              </tbody>
            </table>
            <table className="info-table">
              <tbody>
                <tr>
                  <td className="info-label">Pendidikan</td>
                  <td className="info-value">: {userR?.data.education}</td>
                </tr>
                <tr>
                  <td className="info-label">Klien</td>
                  <td className="info-value">
                    : {getSafe(() => clientR?.data.clientName, "-")}{" "}
                  </td>
                </tr>
                <tr>
                  <td className="info-label">Posisi</td>
                  <td className="info-value">: {positionName}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="tables-section">
            <div>
              <h2 className="section-title">A. KEMAMPUAN UMUM & SIKAP KERJA</h2>
              <table className="data-table">
                <thead>
                  <tr className="table-header">
                    <th className="table-cell" rowSpan={2} colSpan={2}>
                      ASPEK PSIKOLOGIS
                    </th>
                    <th className="table-cell" colSpan={7}>
                      SKALA
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <KemampuanNSikap
                    userScores={userScores}
                    scoreStandards={scoreStandards}
                  />
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div id="page2" className="psikogram-container">
        {infoSection && (
          <div ref={infoSectionRef}>
            <div className="text-center">
              <h1 className="title">PSIKOGRAM</h1>
            </div>
            <div className="info-section">
              <table className="info-table">
                <tbody>
                  <tr>
                    <td className="info-label">Nama</td>
                    <td className="info-value">
                      : {userR?.data.name} ( {userR?.data.jenisKelamin} )
                    </td>
                    <td className="info-label-right">Pendidikan</td>
                    <td className="info-value">: {userR?.data.education}</td>
                  </tr>
                  <tr>
                    <td className="info-label">Tempat/Tgl. Lahir</td>
                    <td className="info-value">
                      : {userR?.data.PoB ? userR?.data.PoB : "-"},{" "}
                      {formattedBirthDay}
                    </td>
                    <td className="info-label-right">Klien</td>
                    <td className="info-value">
                      :{" "}
                      {clientR?.data.clientName ? clientR.data.clientName : ""}
                    </td>
                  </tr>
                  <tr>
                    <td className="info-label">Tanggal Psikotes</td>
                    <td className="info-value">: {formattedTestDate}</td>
                    <td className="info-label-right">Posisi</td>
                    <td className="info-value">: {positionName}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}
        <div className="tables-section">
          <div>
            <h2 className="section-title">
              {positionCondR.data.positionRole == "Staff"
                ? "B. KEPRIBADIAN"
                : "B. ASPEK MANAJERIAL & KEPRIBADIAN"}
            </h2>
            <table className="data-table">
              <thead>
                <tr className="table-header">
                  <th className="table-cell" rowSpan={2} colSpan={2}>
                    ASPEK PSIKOLOGIS
                  </th>
                  <th className="table-cell" colSpan={7}>
                    SKALA
                  </th>
                </tr>
              </thead>
              <tbody>
                {positionCondR.data.positionRole === "Staff" ? (
                  <ManajerialNPribadian
                    userScores={userScores}
                    scoreStandards={scoreStandards}
                    isLeader={false}
                  />
                ) : (
                  <ManajerialNPribadian
                    userScores={userScores}
                    scoreStandards={scoreStandards}
                    isLeader={true}
                  />
                )}
              </tbody>
            </table>
          </div>

          <p className="scale-description">
            (1 = Jauh dibawah rata-rata; 2 = Dibawah rata-rata; 3 = Rata-rata
            batas bawah; 4 = Rata-rata; 5 = Rata-rata batas atas; 6 = Diatas
            rata-rata; 7 = Jauh diatas rata-rata)
          </p>

          <p>
            IQ Score: <strong>{userScores.IQscore}</strong>
          </p>
        </div>

        <div className="result-section">
          <div
            className={`result-badge result-${assessment.toLowerCase().replace(/\s+/g, "-")}`}
          >
            {assessment}
          </div>
          <div className="spacer"></div>
          <div
            className={`result-explanation explanation-${assessment.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <p>
              Berdasarkan hasil tes yang dilakukan, {userR?.data.name}{" "}
              <strong>{assessment}</strong> untuk menempati posisi sebagai{" "}
              {getSafe(() => positionName, "-")} di{" "}
              {getSafe(() => clientR?.data.clientName, "-")}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TestTable;
