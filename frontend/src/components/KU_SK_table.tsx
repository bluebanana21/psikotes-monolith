import CustomTableColumn from "./custom_table_column";
import { v4 as uuidv4 } from "uuid";

interface tableComponents {
  scoreStandards: any;
  userScores: any;
}

export default function KemampuanNSikap({
  scoreStandards,
  userScores,
}: tableComponents) {
  return (
    <>
      <tr className="hover:bg-gray-50 bg-gray-50/40">
        <td
          className="border border-black bg-gray-200 font-bold px-2 py-2"
          key={uuidv4()}
        >
          KECERDASAN
        </td>
        <td
          className="border border-black bg-gray-200 font-bold px-2 py-2"
          key={uuidv4()}
        >
          Deskripsi
        </td>
        {[1, 2, 3, 4, 5, 6, 7].map((scale) => (
          <td
            className="px-2 py-2 text-center border border-black font-medium"
            key={uuidv4()}
          >
            {scale}
          </td>
        ))}
      </tr>

      <CustomTableColumn
        title="Kecerdasan umum"
        desc={"Taraf kecerdasan yang dimiliki pelamar"}
        minScore={scoreStandards.KUStandard}
        userScore={userScores.scale}
      />

      <CustomTableColumn
        title="Daya Tangkap"
        desc={
          "Kemampuan menangkap informasi yang diperlukan  yang disampaikan oleh orang lain serta mengolah informasi verbal"
        }
        minScore={scoreStandards.DTStandard}
        userScore={userScores.scale}
      />

      <tr className="hover:bg-gray-50 bg-gray-50/40">
        <td
          className="border border-black bg-gray-200 font-bold px-2 py-2"
          key={uuidv4()}
        >
          SIKAP KERJA
        </td>
        <td
          className="border border-black bg-gray-200 font-bold px-2 py-2"
          key={uuidv4()}
        >
          Deskripsi
        </td>
        {[1, 2, 3, 4, 5, 6, 7].map((scale) => (
          <td
            className="px-2 py-2 text-center border border-black font-medium"
            key={uuidv4()}
          >
            {scale}
          </td>
        ))}
      </tr>

      <CustomTableColumn
        title="Sistematika kerja"
        desc={"Menunjukkan cara bekerja yang metodis dan sistematis"}
        minScore={scoreStandards.CStandard}
        userScore={userScores.C}
      />

      <CustomTableColumn
        title="Motivasi Berprestasi"
        desc={
          "Dorongan, kemauan dan kesanggupan  untuk melaksanakan tugas secara optimal"
        }
        minScore={scoreStandards.AStandard}
        userScore={userScores.A}
      />
      <CustomTableColumn
        title="Kepekaan"
        desc={
          "Kemampuan untuk menghayati perasaan, kebutuhan dan keadaan orang lain"
        }
        minScore={scoreStandards.OStandard}
        userScore={userScores.O}
      />

      <CustomTableColumn
        title="Mobilitas"
        desc={"Kesanggupan untuk bekerja secara mobile, outdoors, moving area"}
        minScore={scoreStandards.ZStandard}
        userScore={userScores.Z}
      />

      <CustomTableColumn
        title="Kepercayaan diri"
        desc={
          "Kesanggupan untuk tampil di muka umum dengan percaya diri, bersikap terbuka dan representatif"
        }
        minScore={scoreStandards.XStandard}
        userScore={userScores.X}
      />

      <CustomTableColumn
        title="Ketelitiian dan detail"
        desc={
          "Menunjukkan ketelitian kerja, kesanggupan mengerjakan tugas-tugas yang membutuhkan ketelitian"
        }
        minScore={scoreStandards.DStandard}
        userScore={userScores.D}
      />
    </>
  );
}
