import { useEffect, useRef, useState } from "react";
import html2canvas from "html2canvas"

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

function TableExport() {

  // kostcik results
  const [kostickR, setKostcikR] = useState<responseType>()

  // CFIT results
  const [ciftR, setCiftR] = useState<responseType>()

  // data of user profile
  const [userR, setUserR] = useState<responseType>()

  // data of position and position standards
  const [position, setPosition] = useState<responseType>()

  // data of conditions for said position
  const [conditionsR, setConditionsR] = useState<responseType>()
  var hasil: string = ""

  var userScores: { [key: string]: number } = { kecerdasanUmum: 7, dayaTangkap: 7, G: 7, L: 3, I: 2, T: 5, V: 6, S: 4, R: 6, D: 4, C: 3, E: 5, N: 4, A: 5, P: 3, X: 4, B: 3, O: 3, Z: 7, K: 5, F: 4, W: 6 };

  // ini make nilai standard buat level manager
  var ScoreStandards: any = { id: 1, positionName: "Gamer", KUStandard: 4, DTStandard: 4, GStandard: 3, LStandard: 4, IStandard: 4, TStandard: 3, VStandard: 3, SStandard: 3, RStandard: 3, DStandard: 4, CStandard: 3, EStandard: 3, NStandard: 3, AStandard: 4, PStandard: 3, XStandard: 4, BStandard: 4, OStandard: 3, ZStandard: 3, KStandard: 3, FStandard: 3, WStandard: 3 }

  const targetRef = useRef();

  const userId = 1;
  const positionId = 1;

  useEffect(() => {
    fetch(`http://localhost:3005/api/kostick-user-results/${userId}`).then((res) => res.json()).then((data) => { setKostcikR(data); }).catch(error => console.error(`error fetching results: ${error}`))

    fetch(`http://localhost:3005/api/get-users/${userId}`).then((res) => res.json()).then((data) => { setUserR(data); }).catch(error => console.error(`error fetching results: ${error}`))

    fetch(`http://localhost:3005/api/get-positions/${positionId}`).then((res) => res.json()).then((data) => { setPosition(data) }).catch(error => console.error(`error fetching positions ${error}`))

    fetch(`http://localhost:3005/api/get-position-condition/${positionId}`).then((res) => res.json()).then((data) => { setConditionsR(data) }).catch(error => console.error(`error fetching conditions: ${error}`))

  }, [])


  if (!kostickR || !userR || !position || !conditionsR) {
    return <div>Kostick results belonging to user {userId} not found</div>
  }

  console.log(`this is first version of ${ScoreStandards}`)

  var ScoreStandards: any = position.data
  console.log(`this is second version of ${ScoreStandards}`)

  const { kecerdasanUmum, dayaTangkap, ...rest } = userScores;
  const { id, positionName, KUStandard, DTStandard, ...restOfStandards } = ScoreStandards

  let unmetStandards = 0
  console.log(`Check for g Standard ${restOfStandards["GStandard"]}`)

  // check to see how many aspects dont meet standards
  for (const [key, value] of Object.entries(rest)) {
    console.log(key)
    if (value < restOfStandards[`${key}Standard`]) {
      unmetStandards++;
    }
  }

  console.log(`unmetStandards is ${unmetStandards}`)

  userScores.kecerdasanUmum = 4;
  userScores.dayaTangkap = 4

  const firstCond = eval("userScores.kecerdasanUmum >= KUStandard && userScores.dayaTangkap >= DTStandard ");
  const secondCond = eval("unmetStandards <= 2 ")
  const thirdCond = eval("userScores.kecerdasanUmum < (KUStandard - 2) || userScores.dayaTangkap < (DTStandard - 2)")
  const fourthCond = eval("unmetStandards >= 3 && unmetStandards <= 5 ")
  const fifthCond = eval("userScores.kecerdasanUmum == 1 || userScores.dayaTangkap == 1")
  const sixthCond = eval("unmetStandards > 5")

  if (firstCond) {
    console.log("Calon pegawai disarankan, lesgoo");
    hasil = "Disarankan"
  }
  if (secondCond) {
    console.log("Masih disarankan~~");
    hasil = "Disarankan"
  }
  if (thirdCond) {
    console.log("calon Dipertimbangkan")
    hasil = "Dipertimbangkan"
  }
  if (fourthCond) {
    console.log("Calon masih dipertimbangkan");
    hasil = "Dipertimbangkan"
  }
  if (fifthCond) {
    console.log("Tidak disarankan");
    hasil = "Tidak Disarankan"
  }
  if (sixthCond) {
    console.log("masih tidak disarankan")
    hasil = "Tidak Disarankan"
  }
  const positionData = position.data
  const kostickData = kostickR.data
  const userData = userR.data
  const conditionsData = conditionsR.data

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
              <td className="py-3 px-4 border-b border-gray-200">{kostickR.data.C}</td>
              <td className="py-3 px-4 border-b border-gray-200">{positionData.CStandard}</td>
            </tr>

            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Motivasi berprestasi
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI A</td>
              <td className="py-3 px-4 border-b border-gray-200">{kostickData.A}</td>
              <td className="py-3 px-4 border-b border-gray-200">{positionData.AStandard}</td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                KePekaan
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI Z</td>
              <td className="py-3 px-4 border-b border-gray-200">3</td>
              <td className="py-3 px-4 border-b border-gray-200">{positionData.ZStandard}</td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Mobilitas
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI X</td>
              <td className="py-3 px-4 border-b border-gray-200">3</td>
              <td className="py-3 px-4 border-b border-gray-200">{positionData.XStandard}</td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Kepercayaan diri
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI D</td>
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

      <div className="p-4 m-2 bg-blue-400 border-b border-gray-200">
        {hasil}
      </div>
    </div>
  );
};

export default TableExport;
