import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import KemampuanNSikap from "../../components/KU_SK_table";
import ManajerialNPribadian from "../../components/AS_K_table";
import type { kostcikType, responseType } from "@/interfaces/interfaces";

function TableExport() {
  const [kostickR, setKostcikR] = useState<responseType>()
  const [ciftR, setCiftR] = useState<responseType>()
  const [userR, setUserR] = useState<responseType>()
  const [position, setPosition] = useState<responseType>()
  const [client, setClient] = useState<responseType>();
  const [conditionsR, setConditionsR] = useState<responseType>()
  const [sheetData, setSheetData] = useState(null)

  var hasil: string = ""

  const targetRef = useRef();
  const { userId } = useParams();

  useEffect(() => {
    fetch(`http://localhost:3005/api/get-users/${userId}`).then((res) => res.json()).then((data) => { setUserR(data); })

    fetch(`http://localhost:3005/api/kostick-user-results/${userId}`).then((res) => res.json()).then((data) => { setKostcikR(data) }).catch(error => console.error(`error fetching results:`, error))

    fetch(`http://localhost:3005/api/CIFT-user-reviews/${userId}`).then((res) => res.json()).then((data) => { setCiftR(data) }).catch(error => console.error(`error fetching conditions:`, error))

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

  const { scale, ...rest } = userScores;
  const { id, positionName, KUStandard, DTStandard, ...restOfStandards } = scoreStandards

  var staffScores = []; // For scores applicable to staff role

  let unmetStandards = 0

  //  for (let [key, value] of Object.entries(rest)) {
  //    if (key !== "L" || key !== "P" || key !== "I") { // Aspect L, P, and I are only used for leader roles
  //      staffScores.push({ key: value })
  //    }
  //    if (position.data.positionRole == "Staff") {
  //      for (let [key, value] of Object.entries(staffScores)) {
  //        if (value < restOfStandards[`${key}Standard`] && value) {
  //          unmetStandards++
  //        }
  //      }
  //    } else {
  //      if (value < restOfStandards[`${key}Standard`] && value) {
  //        unmetStandards++;
  //      }
  //    }
  //  }

  // check to see how many aspects dont meet standards
  for (let [key, value] of Object.entries(rest)) {
    console.log(key)
    if (value < restOfStandards[`${key}Standard`]) {
      console.log(`user score of ${value} did not meet the ${key} standard which is ${restOfStandards[`${key}Standard`]}`)
      unmetStandards++;
    }
  }

  const CFITData: any = ciftR.data
  const kostickData: kostcikType = kostickR.data
  const conditionsData: any = conditionsR.data

  const firstCond = eval(conditionsData.DS1);
  const secondCond = eval(conditionsData.DS2);
  const thirdCond = eval(conditionsData.DI1);
  const fourthCond = eval(conditionsData.DI2);
  const fifthCond = eval(conditionsData.TD1);
  const sixthCond = eval(conditionsData.TD2);

  if (firstCond || secondCond) {
    hasil = "Disarankan"
  }
  if (thirdCond || fourthCond) {
    hasil = "Dipertimbangkan"
  }
  if (fifthCond || sixthCond) {
    hasil = "Tidak Disarankan"
  }

  const conditionStyles: Record<string, string> = {
    "Disarankan": "bg-green-400 border border-green-800",
    "Dipertimbangkan": "bg-yellow-400 border border-yellow-800 ",
    "Tidak Disarankan": "bg-red-400 border border-red-800"
  }

  const penjelasanStyles: Record<string, string> = {
    "Disarankan": "bg-green-200 text-green-800",
    "Dipertimbangkan": "bg-yellow-200 text-yellow-800",
    "Tidak Disarankan": "bg-red-200 text-red-800"
  }

  const usersBirthDay = new Date(userR?.data.DoB)
  const formattedBirthDay = usersBirthDay.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  const testDate = new Date(rest.testDate)
  const formattedTestDate = testDate.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  return (
    <div className="w-full max-w-5xl mx-auto p-8 bg-white">
      <div className="text-center mb-6">
        <h1 className="text-2xl font-bold">PSIKOGRAM</h1>
      </div>

      <div className="mb-6 border-b border-gray-300 pb-4">
        <table className="w-full text-sm">
          <tbody>
            <tr>
              <td className="py-1 w-32">Nama</td>
              <td className="py-1 w-64">: {userR?.data.name} ( {userR?.data.jenisKelamin} )</td>
              <td className="py-1 text-right pr-4">Pendidikan</td>
              <td className="py-1">: {userR?.data.education}</td>
            </tr>
            <tr>
              <td className="py-1">Tempat/Tgl. Lahir</td>
              <td className="py-1">: {userR?.data.PoB ? userR?.data.PoB : 'Kosong'}, {formattedBirthDay}</td>
              <td className="py-1"></td>
              <td className="py-1"></td>
            </tr>
            <tr>
              <td className="py-1">Tanggal Psikotes</td>
              <td className="py-1">: {formattedTestDate}</td>
              <td className="py-1 text-right pr-4">Untuk Posisi</td>
              <td className="py-1">: {client?.data.clientName} - {positionName}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex justify-between mb-4">
        <button
          onClick={handleOnExport}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Export to Excel
        </button>

      </div>

      <div className="mb-6 flex flex-col gap-8">
        <div>
          <h2 className="text-lg font-bold mb-2">A. KEMAMPUAN UMUM & SIKAP KERJA</h2>

          <table className="w-full border-collapse border border-black text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-black px-2 py-2 text-center" rowSpan={2}>
                  ASPEK PSIKOLOGIS
                </th>
                <th className="border border-black px-2 py-2 text-center" colSpan={7}>
                  SKALA
                </th>
              </tr>
            </thead>
            <tbody>
              <KemampuanNSikap userScores={userScores} scoreStandards={scoreStandards} />
            </tbody>
          </table>
        </div>
        <div>
          <h2 className="text-lg font-bold mb-2">{position.data.positionRole == "Staff" ? "B. KEPRIBADIAN" : "B. ASPEK MANAJERIAL & KEPRIBADIAN"}</h2>
          <table className="w-full border-collapse border border-black text-sm">
            <thead>
              <tr className="bg-gray-100">
                <th className="border border-black px-2 py-2 text-center" rowSpan={2}>
                  ASPEK PSIKOLOGIS
                </th>
                <th className="border border-black px-2 py-2 text-center" colSpan={7}>
                  SKALA
                </th>
              </tr>
            </thead>
            <tbody>
              {position.data.positionRole === "Staff" ? (
                <>
                  <ManajerialNPribadian userScores={userScores} scoreStandards={scoreStandards} isLeader={false} />
                </>
              ) : (
                <>
                  <ManajerialNPribadian userScores={userScores} scoreStandards={scoreStandards} isLeader={true} />
                </>
              )}
            </tbody>
          </table>
        </div>

        <p className="text-xs mt-2 italic">
          (1 = Jauh dibawah rata-rata; 2 = Dibawah rata-rata; 3 = Rata-rata batas bawah; 4 = Rata-rata; 5 = Rata-rata batas atas; 6 = Diatas rata-rata; 7 = Jauh diatas rata-rata)
        </p>
      </div>

      <div className="mt-6 grid grid-cols-4 gap-4">
        <div className={`${conditionStyles[hasil]} text-center border-2 flex text-white font-bold text-lg px-4 py-2 rounded-2xl items-center justify-center`}>
          {hasil}
        </div>
        <div className="col-span-1">
        </div>
        <div className={`${penjelasanStyles[hasil]} text-sm p-4 col-span-2 rounded-2xl`}>
          <p className="">
            Berdasarkan hasil tes yang dilakukan, {userR?.data.name} <strong>{hasil}</strong> untuk menempati posisi sebagai {positionName} di {client?.data.clientName}.
          </p>
        </div>
      </div>


    </div>
  );
};

export default TableExport;
