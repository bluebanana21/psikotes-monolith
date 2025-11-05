import { useEffect, useRef, useState } from "react";
import type Kostick from "./kostick";
import html2canvas from "html2canvas"
import { crc32 } from "zlib";

interface kostcikType {
  id: number;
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
}

interface responseType {
  success: string;
  message: string;
  data: [any];
}

interface positionThing {
  id: number;
  positionName: string;
  KUStandard: number;
  DTStandard: number;
  GStandard: number,
  LStandard: number,
  IStandard: number,
  TStandard: number,
  VStandard: number,
  SStandard: number,
  RStandard: number,
  DStandard: number,
  CStandard: number,
  EStandard: number,
  NStandard: number,
  AStandard: number,
  PStandard: number,
  XStandard: number,
  BStandard: number,
  OStandard: number,
  ZStandard: number,
  KStandard: number,
  FStandard: number,
  WStandard: number
}

function TableExport() {
  const [kostickR, setKostcikR] = useState<responseType>()
  const [userR, setUserR] = useState<responseType>()
  const [position, setPosition] = useState<responseType>()

  var userScores: { [key: string]: number } = { kecerdasanUmum: 0, dayaTangkap: 0, G: 0, L: 0, I: 0, T: 0, V: 0, S: 0, R: 0, D: 0, C: 0, E: 0, N: 0, A: 0, P: 0, X: 0, B: 0, O: 0, Z: 0, K: 0, F: 0, W: 0 };

  const { kecerdasanUmum, dayaTangkap, ...rest } = userScores;

  let unmetStandards = 0

  // for second condition
  for (const [key, value] of Object.entries(rest)) {
    if (value < 3) {
      unmetStandards++;
    }
  }

  console.log(`unmetStandard is ${unmetStandards}`)

  userScores.kecerdasanUmum = 4;
  userScores.dayaTangkap = 4

  const standar_KU = 3;
  const standar_DT = 3;

  const firstCond = eval("userScores.kecerdasanUmum >= standar_KU && userScores.dayaTangkap >= standar_DT ");
  const secondCond = eval("rest")
  const thirdCond = eval("")
  const fourthCond = eval("")
  const fifthCOnd = eval("userScores.kecerdasanUmum == 1 || userScores.dayaTangkap == 1")
  const sixthCond = eval("")

  if (firstCond) {
    console.log("Calon pegawai disarankan, lesgoo")
  }

  const targetRef = useRef();

  const userId = 1;
  const positionId = 1;

  useEffect(() => {
    fetch(`http://localhost:3005/api/kostick-user-results/${userId}`).then((res) => res.json()).then((data) => { setKostcikR(data); }).catch(error => console.error(`error fetching results: ${error}`))

    fetch(`http://localhost:3005/api/get-users/${userId}`).then((res) => res.json()).then((data) => { setUserR(data); }).catch(error => console.error(`error fetching results: ${error}`))

    fetch(`http://localhost:3005/api/get-positions/${positionId}`).then((res) => res.json()).then((data) => { setPosition(data) }).catch(error => console.error(`error fetching positions ${error}`))

  }, [])

  console.log(kostickR)

  if (!kostickR || !userR || !position) {
    return <div>Kostick results belonging to user {userId} not found</div>
  }

  const positionData = position.data
  const kostickData = kostickR.data
  const userData = userR.data

  return (
    <div ref={targetRef} className="p-6 bg-gray-50 min-h-screen flex justify-center items-start">
      <div className="w-full max-w-5xl bg-white shadow-xl rounded-2xl p-6 overflow-x-auto">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          Aspek Psikologis
        </h2>
        <button
          onClick={async () => {
            const element = targetRef.current;
            if (!element) return;

            try {
              const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                logging: false
              });

              const imgData = canvas.toDataURL('image/png');
              const pdf = new jsPDF('p', 'mm', 'a4');
              const pdfWidth = pdf.internal.pageSize.getWidth();
              const pdfHeight = pdf.internal.pageSize.getHeight();
              const imgWidth = canvas.width;
              const imgHeight = canvas.height;
              const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
              const imgX = (pdfWidth - imgWidth * ratio) / 2;
              const imgY = 0;

              pdf.addImage(imgData, 'PNG', imgX, imgY, imgWidth * ratio, imgHeight * ratio);
              pdf.save('kostick-results.pdf');
            } catch (error) {
              console.error('Error generating PDF:', error);
            }
          }}
        >
          Export to PDF
        </button>

        <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-gray-100 text-gray-700">
            <tr>
              <th className="py-3 px-4 text-left text-sm font-semibold border-b border-gray-200">
                Aspek Psikologis
              </th>
              <th className="py-3 px-4 text-left text-sm font-semibold border-b border-gray-200">
                Definisi
              </th>
              <th className="py-3 px-4 text-left text-sm font-semibold border-b border-gray-200">
                Source
              </th>
              <th className="py-3 px-4 text-left text-sm font-semibold border-b border-gray-200">
                Skor User
              </th>
              <th className="py-3 px-4 text-left text-sm font-semibold border-b border-gray-200">
                Level {positionData.positionName}               </th>
            </tr>
          </thead>

          <tbody className="text-gray-700">
            <tr className="hover:bg-gray-50">
              <td className="py-3 px-4 border-b border-gray-200">Blank</td>
              <td className="py-3 px-4 border-b border-gray-200">Blank</td>
              <td className="py-3 px-4 border-b border-gray-200">Blank</td>
              <td className="py-3 px-4 border-b border-gray-200">Blank</td>
              <td className="py-3 px-4 border-b border-gray-200">
                Angka standar
              </td>
            </tr>

            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Kecerdasan
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
            </tr>

            <tr className="hover:bg-gray-50">
              <td className="py-3 px-4 border-b border-gray-200">
                Kecerdasan umum
              </td>
              <td className="py-3 px-4 border-b border-gray-200">CFIT</td>
              <td className="py-3 px-4 border-b border-gray-200">IQ CIFT</td>
              <td className="py-3 px-4 border-b border-gray-200">Skor user 4</td>
              <td className="py-3 px-4 border-b border-gray-200">
                {positionData.KUStandard}              </td>
            </tr>

            <tr className="hover:bg-gray-50">
              <td className="py-3 px-4 border-b border-gray-200">
                Daya tangkap
              </td>
              <td className="py-3 px-4 border-b border-gray-200">CFIT</td>
              <td className="py-3 px-4 border-b border-gray-200">Skala CIFT</td>
              <td className="py-3 px-4 border-b border-gray-200">Skor user 4</td>
              <td className="py-3 px-4 border-b border-gray-200">
                {positionData.DTStandard}
              </td>
            </tr>

            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Siap Kerja
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
            </tr>

            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Sistematika Kerja
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI C</td>
              <td className="py-3 px-4 border-b border-gray-200">{kostickData.C}</td>
              <td className="py-3 px-4 border-b border-gray-200">{positionData.CStandard}</td>
            </tr>

            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Motivasi berprestasi
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI C</td>
              <td className="py-3 px-4 border-b border-gray-200">{kostickData.A}</td>
              <td className="py-3 px-4 border-b border-gray-200">{positionData.AStandard}</td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                KePekaan
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI C</td>
              <td className="py-3 px-4 border-b border-gray-200">3</td>
              <td className="py-3 px-4 border-b border-gray-200">{positionData.ZStandard}</td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Mobilitas
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI C</td>
              <td className="py-3 px-4 border-b border-gray-200">3</td>
              <td className="py-3 px-4 border-b border-gray-200">{positionData.XStandard}</td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Kepercayaan diri
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI C</td>
              <td className="py-3 px-4 border-b border-gray-200">3</td>
              <td className="py-3 px-4 border-b border-gray-200">{positionData.DStandard}</td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Ketelitiaan dan detail
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">3</td>
              <td className="py-3 px-4 border-b border-gray-200">{positionData.DStandard}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TableExport;
