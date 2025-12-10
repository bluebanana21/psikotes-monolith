import CustomTableColumn from "./custom_table_column";

interface tableComponents {
  scoreStandards: any,
  userScores: any
}

export default function KemampuanNSikap({ scoreStandards, userScores }: tableComponents) {
  return (<>

    <tr className="hover:bg-gray-50 bg-gray-50/40">
      <td className="py-3 px-4 border-b border-gray-200 font-medium">
        Kecerdasan
      </td>
      <td className="py-3 px-4 border-b border-gray-200 font-medium">
        1
      </td>
      <td className="py-3 px-4 border-b border-gray-200 font-medium">
        2
      </td>
      <td className="py-3 px-4 border-b border-gray-200 font-medium">
        3
      </td>
      <td className="py-3 px-4 border-b border-gray-200 font-medium">
        4
      </td>
      <td className="py-3 px-4 border-b border-gray-200 font-medium">
        5
      </td>
      <td className="py-3 px-4 border-b border-gray-200 font-medium">
        6
      </td>
      <td className="py-3 px-4 border-b border-gray-200 font-medium">
        7
      </td>
    </tr>

    <CustomTableColumn title="Kecerdasan umum" desc={"Taraf kecerdasan yang dimiliki pelamar"} minScore={scoreStandards.KUStandard} userScore={userScores.scale} />

    <CustomTableColumn title="Daya Tangkap" desc={"Kemampuan menangkap informasi yang diperlukan  yang disampaikan oleh orang lain serta mengolah informasi verbal"} minScore={scoreStandards.KUStandard} userScore={userScores.scale} />


    <tr className="hover:bg-gray-50 bg-gray-50/40">
      <td className="py-3 px-4 border-b border-gray-200 font-medium">
        Sikap Kerja
      </td>
      <td className="py-3 px-4 border-b border-gray-200 font-medium">
        1
      </td>
      <td className="py-3 px-4 border-b border-gray-200 font-medium">
        2
      </td>
      <td className="py-3 px-4 border-b border-gray-200 font-medium">
        3
      </td>
      <td className="py-3 px-4 border-b border-gray-200 font-medium">
        4
      </td>
      <td className="py-3 px-4 border-b border-gray-200 font-medium">
        5
      </td>
      <td className="py-3 px-4 border-b border-gray-200 font-medium">
        6
      </td>
      <td className="py-3 px-4 border-b border-gray-200 font-medium">
        7
      </td>
    </tr>

    <CustomTableColumn title="Sistematika kerja" desc={"Menunjukkan cara bekerja yang metodis dan sistematis"} minScore={scoreStandards.CStandard} userScore={userScores.C} />

    <CustomTableColumn title="Motivasi Berprestasi" desc={"Dorongan, kemauan dan kesanggupan  untuk melaksanakan tugas secara optimal"} minScore={scoreStandards.AStandard} userScore={userScores.A} />
    <CustomTableColumn title="Kepekaan" desc={"Kemampuan untuk menghayati perasaan, kebutuhan dan keadaan orang lain"} minScore={scoreStandards.ZStandard} userScore={userScores.Z} />

    <CustomTableColumn title="Mobilitas" desc={"Kesanggupan untuk bekerja secara mobile, outdoors, moving area"} minScore={scoreStandards.Xtandard} userScore={userScores.X} />

    <CustomTableColumn title="Kepercayaan diri" desc={"Kesanggupan untuk tampil di muka umum dengan percaya diri, bersikap terbuka dan representatif"} minScore={scoreStandards.DStandard} userScore={userScores.D} />

    <CustomTableColumn title="Ketelitiian dan detail" desc={"Menunjukkan ketelitian kerja, kesanggupan mengerjakan tugas-tugas yang membutuhkan ketelitian"} minScore={scoreStandards.DStandard} userScore={userScores.D} />
  </>
  )
}
