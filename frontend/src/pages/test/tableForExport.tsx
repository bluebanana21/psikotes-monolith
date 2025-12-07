import type { a } from "framer-motion/client";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";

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

interface userType {
  id: number
  name: string;
  email: string;
  jenisKelamin: string;
  education: string;
  clientId: number;
  positionId: number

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

  const [sheetData, setSheetData] = useState(null)

  var hasil: string = ""

  const targetRef = useRef(); // mo ngubah ke PDF harus make ref kayanya
  const { userId } = useParams();

  useEffect(() => {

    fetch(`http://localhost:3005/api/get-users/${userId}`).then((res) => res.json()).then((data) => { setUserR(data); })
    fetch(`http://localhost:3005/api/kostick-user-results/${userId}`).then((res) => res.json()).then((data) => { setKostcikR(data) }).catch(error => console.error(`error fetching results:`, error))
    fetch(`http://localhost:3005/api/CIFT-user-reviews/${userId}`).then((res) => res.json()).then((data) => { setCiftR(data) }).catch(error => console.error(`error fetching conditions:`, error))

    console.log(userR)
    if (!userR) {
      return console.log('UserR not found')
    }


  }, [userId])


  useEffect(() => {
    if (!userR || !userR.data) {
      return console.log('UserR not found')
    };

    const userData: any = userR.data
    const positionId: any = userData.positionId;

    console.log(`UserId is `, userId);
    console.log(`PositionId is `, positionId)

    fetch(`http://localhost:3005/api/get-positions/${positionId}`).then((res) => res.json()).then((data) => { setPosition(data) }).catch(error => console.error(`error fetching positions`, error))

    fetch(`http://localhost:3005/api/get-position-detail/${positionId}`).then((res) => res.json()).then((data) => { setConditionsR(data) }).catch(error => console.error(`error fetching conditions:`, error))


  }, [userR, userId])
  if (!kostickR) {
    return <div>Kostick results belonging to user {userId} not found</div>
  }

  if (!ciftR) {
    return <div>CIFT results belonging to user {userId} not found</div>

  }

  if (!position) {
    return <div>position results belonging to user {userId} not found</div>
  }

  if (!conditionsR) {
    return <div>conditions results belonging to user {userId} not found</div>

  }

  const handleOnExport = () => {
    console.log(sheetData)
  }

  var userScores: any = { ...ciftR.data, ...kostickR.data }
  var scoreStandards: any = position.data

  for (const [key, value] of Object.entries(userScores)) {
    console.log(`key is ${key}`)
  }

  console.log(`this is userScores ${userScores}`)
  console.log(`this is scorestandards ${scoreStandards}`)

  const { scale, ...rest } = userScores;
  const { id, positionName, KUStandard, DTStandard, ...restOfStandards } = scoreStandards

  let unmetStandards = 0

  // check to see how many aspects dont meet standards
  for (const [key, value] of Object.entries(rest)) {
    console.log(key)
    if (value < restOfStandards[`${key}Standard`]) {
      console.log(`user score of ${key} dit not meet the ${key} standard which is ${restOfStandards[`${key}Standard`]}`)
      unmetStandards++;
    }
  }

  console.log(`unmetStandards is ${unmetStandards}`);
  console.log();
  console.log(`daya tangkap ${scale}`)

  const CFITData: any = ciftR.data
  const kostickData: any = kostickR.data
  const conditionsData: any = conditionsR.data

  const firstCond = eval(conditionsData.DS1);
  const secondCond = eval(conditionsData.DS2);
  const thirdCond = eval(conditionsData.DI1);
  const fourthCond = eval(conditionsData.DI2);
  const fifthCond = eval(conditionsData.TD1);
  const sixthCond = eval(conditionsData.TD2);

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

  return (
    <div className="p-6 bg-gray-50 min-h-screen flex justify-center items-start">
      <div className="w-full max-w-5xl bg-white shadow-xl rounded-2xl p-6 overflow-x-auto">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          Aspek Psikologis
        </h2>

        <button onClick={handleOnExport}
        >
          Export to Excel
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
                Level {positionName}               </th>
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
              <td className="py-3 px-4 border-b border-gray-200">{CFITData.IQscore}</td>

            </tr>

            <tr className="hover:bg-gray-50">
              <td className="py-3 px-4 border-b border-gray-200">
                Daya tangkap
              </td>
              <td className="py-3 px-4 border-b border-gray-200">CFIT</td>
              <td className="py-3 px-4 border-b border-gray-200">Skala CIFT</td>
              <td className="py-3 px-4 border-b border-gray-200">{CFITData.scale}</td>
              <td className="py-3 px-4 border-b border-gray-200">
                {scoreStandards.DTStandard}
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
              <td className="py-3 px-4 border-b border-gray-200">{scoreStandards.CStandard}</td>
            </tr>

            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Motivasi berprestasi
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI A</td>
              <td className="py-3 px-4 border-b border-gray-200">{kostickData.A}</td>
              <td className="py-3 px-4 border-b border-gray-200">{scoreStandards.AStandard}</td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Kepekaan
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI Z</td>
              <td className="py-3 px-4 border-b border-gray-200">{kostickData.Z}</td>
              <td className="py-3 px-4 border-b border-gray-200">{scoreStandards.ZStandard}</td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Mobilitas
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI X</td>
              <td className="py-3 px-4 border-b border-gray-200">{kostickData.X}</td>
              <td className="py-3 px-4 border-b border-gray-200">{scoreStandards.XStandard}</td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Kepercayaan diri
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI D</td>
              <td className="py-3 px-4 border-b border-gray-200">{kostickData.D}</td>
              <td className="py-3 px-4 border-b border-gray-200">{scoreStandards.DStandard}</td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Ketelitiaan dan detail
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">{kostickData.D}</td>
              <td className="py-3 px-4 border-b border-gray-200">{scoreStandards.DStandard}</td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                KEPRIBADIAN </td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Stabilitas emosi
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI E</td>
              <td className="py-3 px-4 border-b border-gray-200">{kostickData.E}</td>
              <td className="py-3 px-4 border-b border-gray-200">{scoreStandards.EStandard}</td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Komitmen pada tugas
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI N</td>
              <td className="py-3 px-4 border-b border-gray-200">{kostickData.N}</td>
              <td className="py-3 px-4 border-b border-gray-200">{scoreStandards.NStandard}</td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Kerjasama
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI B</td>
              <td className="py-3 px-4 border-b border-gray-200">{kostickData.B}</td>
              <td className="py-3 px-4 border-b border-gray-200">{scoreStandards.BStandard}</td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Hubungan Interpersonal
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI S</td>
              <td className="py-3 px-4 border-b border-gray-200">{kostickData.S}</td>
              <td className="py-3 px-4 border-b border-gray-200">{scoreStandards.SStandard}</td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Agresifitas verbal
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI K</td>
              <td className="py-3 px-4 border-b border-gray-200">{kostickData.K}</td>
              <td className="py-3 px-4 border-b border-gray-200">{scoreStandards.KStandard}</td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Leadership
              </td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Kepemimpinan
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI L</td>
              <td className="py-3 px-4 border-b border-gray-200">{kostickData.L}</td>
              <td className="py-3 px-4 border-b border-gray-200">{scoreStandards.LStandard}</td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                pengambilan keputusan
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI I</td>
              <td className="py-3 px-4 border-b border-gray-200">{kostickData.I}</td>
              <td className="py-3 px-4 border-b border-gray-200">{scoreStandards.IStandard}</td>
            </tr>
            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Perencanaan
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI I</td>
              <td className="py-3 px-4 border-b border-gray-200">{(kostickData.R + kostickData.C) / 2}</td>
              <td className="py-3 px-4 border-b border-gray-200">{scoreStandards.RStandard}</td>
            </tr>

            <tr className="hover:bg-gray-50 bg-gray-50/40">
              <td className="py-3 px-4 border-b border-gray-200 font-medium">
                Pengawasan dan Pengontrolan
              </td>
              <td className="py-3 px-4 border-b border-gray-200"></td>
              <td className="py-3 px-4 border-b border-gray-200">PAPI P</td>
              <td className="py-3 px-4 border-b border-gray-200">{kostickData.P}</td>
              <td className="py-3 px-4 border-b border-gray-200">{scoreStandards.PStandard}</td>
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
