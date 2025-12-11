import { data, map, type a } from "framer-motion/client";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import CIFT from "./getCIFT";
import CustomTableColumn from "../../components/custom_table_column";
import KemampuanNSikap from "../../components/KU_SK_table";
import ManajerialNPribadian from "../../components/AS_K_table";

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
  data: any;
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

  const [client, setClient] = useState<responseType>();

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

    fetch(`http://localhost:3005/api/get-clients/${userData.clientId}`).then((res) => res.json()).then((data) => { setClient(data) }).catch(error => console.error(`error fetching clients`, error))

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
  for (let [key, value] of Object.entries(rest)) {
    console.log(key)

    if (value < restOfStandards[`${key}Standard`]) {

      console.log(`user score of ${value} did not meet the ${key} standard which is ${restOfStandards[`${key}Standard`]}`)
      unmetStandards++;
    }
  }

  console.log(`unmetStandards is ${unmetStandards}`);
  console.log(`daya tangkap ${scale}`)

  const CFITData: any = ciftR.data
  const kostickData: kostcikType = kostickR.data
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

  const conditionStyles: Record<string, string> = {
    "Disarankan": "bg-green-400 border-color",
    "Dipertimbangkan": "bg-yellow-400 ",
    "Tidak Disarankan": "bg-red-400"
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen flex flex-col justify-center items-start">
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
                Skala
              </th>
              <th className="py-3 px-4 text-left text-sm font-semibold border-b border-gray-200">

              </th>
              <th className="py-3 px-4 text-left text-sm font-semibold border-b border-gray-200">

              </th>
              <th className="py-3 px-4 text-left text-sm font-semibold border-b border-gray-200">

              </th>
              <th className="py-3 px-4 text-left text-sm font-semibold border-b border-gray-200">

              </th>
              <th className="py-3 px-4 text-left text-sm font-semibold border-b border-gray-200">

              </th>
              <th className="py-3 px-4 text-left text-sm font-semibold border-b border-gray-200">

              </th>
            </tr>
          </thead>

          <tbody className="text-gray-700">
            {
              position.data.positionRole === "Staff" ?
                (<>
                  <KemampuanNSikap userScores={userScores} scoreStandards={scoreStandards} />
                  <ManajerialNPribadian userScores={userScores} scoreStandards={scoreStandards} isLeader={false} />
                </>
                )
                :
                (<>
                  <KemampuanNSikap userScores={userScores} scoreStandards={scoreStandards} />
                  <ManajerialNPribadian userScores={userScores} scoreStandards={scoreStandards} isLeader={true} />
                </>)
            }
          </tbody>
        </table>
        <p>(1 = Jauh dibawah rata-rata; 2 = Dibawah rata-rata; 3 = Rata-rata batas bawah; 4 = Rata-rata; 5 = Rata-rata batas atas; 6 = Diatas rata-rata; 7 = Jauh diatas rata-rata)</p>
      </div>

      <div className="flex flex-row">

        <div className={`border ${conditionStyles[hasil]} text-white font-bold rounded-md p-4 m-2 `}>
          {hasil}
        </div>
        <div>
        </div>
        <p>
          Berdasarkan hasil tes yang dilakukan, {userR?.data.name} {hasil} untuk menempati posisi sebagai {positionName} di {client?.data.clientName}.
        </p>

      </div>
    </div>
  );
};

export default TableExport;
