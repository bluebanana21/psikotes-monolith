import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import KemampuanNSikap from "../../components/KU_SK_table";
import ManajerialNPribadian from "../../components/AS_K_table";
import type { kostickType, responseType } from "../../interfaces/interfaces";
import jsPDF from "jspdf";
import html2canvas from "html2canvas-pro";
import "./TableExport.css"; // Import the CSS file
import { data } from "framer-motion/client";

function getSafe(fn: any, defaultVal: any) {
  try {
    return fn();
  } catch (e) {
    return defaultVal;
  }
}

function TableExport() {
  const [userR, setUserR] = useState<responseType>();
  const [client, setClient] = useState<responseType>();
  const [conditionsR, setConditionsR] = useState<responseType>();
  const [ScoresR, setScoresR] = useState<responseType>();
  const [infoSection, setInfoSection] = useState(false);
  const [buttonIsVisible, setButtonIsVisible] = useState(true);
  const infoSectionRef = useRef(null);

  const { userId } = useParams();

  useEffect(() => {
    fetch(`http://localhost:3005/api/get-users/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setUserR(data);
      });

    fetch(`http://localhost:3005/api/get-user-scores/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setScoresR(data);
      })
      .catch((error) => console.error(`error fetching user socre`, error));

    if (!userR) {
      return console.log("UserR not found");
    }
  }, [userId]);

  useEffect(() => {
    if (!userR || !userR.data) {
      return console.log("UserR not found");
    }

    const userData: any = userR.data;
    const positionId: any = userData.positionId;

    fetch(`http://localhost:3005/api/get-position-detail/${positionId}`)
      .then((res) => res.json())
      .then((data) => {
        setConditionsR(data);
      })
      .catch((error) => console.error(`error fetching conditions:`, error));

    fetch(`http://localhost:3005/api/get-clients/${userData.clientId}`)
      .then((res) => res.json())
      .then((data) => {
        setClient(data);
      })
      .catch((error) => console.error(`error fetching clients`, error));
  }, [userR, userId]);

  if (!conditionsR) {
    return <div>conditions results belonging to user {userId} not found</div>;
  }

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

  var userScores: any = ScoresR?.data;
  var scoreStandards: any = conditionsR.data;
  const positionName = scoreStandards.positionName;

  const { scale, ...rest } = userScores;

  const usersBirthDay = new Date(userR?.data.DoB);
  const formattedBirthDay = usersBirthDay.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const testDate = new Date(rest.testDate);
  const formattedTestDate = testDate.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  if (!userR && !client && !conditionsR && !ScoresR) {
    return <> No Data Found</>;
  }

  return (
    <div className="justify-center items-center">
      <div className="">
        <div
          className="p-6 button-container flex justify-between"
          style={{ marginBottom: "20px" }}
        >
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
                    : {getSafe(() => client?.data.clientName, "-")}{" "}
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
                      : {client?.data.clientName ? client.data.clientName : ""}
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
              {conditionsR.data.positionRole == "Staff"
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
                {conditionsR.data.positionRole === "Staff" ? (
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
            className={`result-badge result-${userScores.keterangan.toLowerCase().replace(/\s+/g, "-")}`}
          >
            {userScores.keterangan}
          </div>
          <div className="spacer"></div>
          <div
            className={`result-explanation explanation-${userScores.keterangan.toLowerCase().replace(/\s+/g, "-")}`}
          >
            <p>
              Berdasarkan hasil tes yang dilakukan, {userR?.data.name}{" "}
              <strong>{userScores.keterangan}</strong> untuk menempati posisi
              sebagai {getSafe(() => positionName, "-")} di{" "}
              {getSafe(() => client?.data.clientName, "-")}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TableExport;
