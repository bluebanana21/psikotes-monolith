import CustomTableColumn from "./custom_table_column";
import { v4 as uuidv4 } from "uuid";

interface tableComponents {
  scoreStandards: any;
  userScores: any;
  isLeader: boolean;
}

export default function ManajerialNPribadian({
  scoreStandards,
  userScores,
  isLeader,
}: tableComponents) {
  return (
    <>
      {isLeader ? (
        <>
          <tr>
            <td
              className="border border-black bg-gray-200 font-bold px-2 py-2"
              key={uuidv4()}
            >
              LEADERSHIP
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
            title="Kepemimpinan"
            desc={
              "Menunjukkan peran untuk memimpin dan mengatur orang lain untuk mencapai tujuan "
            }
            minScore={scoreStandards.LStandard}
            userScore={userScores.L}
          />
          <CustomTableColumn
            title="Perencanaan"
            desc={
              "Menunjukkan kemampuan untuk dapat mengindentifikasi permasalahan dan mengelola sumber daya  dalam mencapai  target secara efektif dan efisien"
            }
            minScore={scoreStandards.RStandard}
            userScore={(userScores.R + userScores.C) / 2}
          />
          <CustomTableColumn
            title="Pengambilan keputusan"
            desc={
              "Menunjukkan kemampuan mengambil keputusan yang tepat dalam waktu singkat"
            }
            minScore={scoreStandards.IStandard}
            userScore={userScores.I}
          />
          <CustomTableColumn
            title="Pengawasan dan Pengontrolan"
            desc={
              "Menunjukkan kemampuan untuk mengarahkan dan memonitoring hasil kerja bawahan"
            }
            minScore={scoreStandards.PStandard}
            userScore={userScores.P}
          />
        </>
      ) : null}

      <tr>
        <td
          className="border border-black bg-gray-200 font-bold px-2 py-2"
          key={uuidv4()}
        >
          KEPRIBADIAN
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
        title="Stabilitas emosi"
        desc={
          "Menunjukkan kematangan pribadi, mampu mengendalkan emosi, tidak mudah marah serta mampu untuk menyesuaikan (emosinya) dengan situasi"
        }
        minScore={scoreStandards.EStandard}
        userScore={userScores.E}
      />

      <CustomTableColumn
        title="Komitmen pada tugas"
        desc={
          "Kesediaan untuk mengerjakan tugas hingga tuntas dengan hasil yang dapat dipertanggung jawabkan"
        }
        minScore={scoreStandards.NStandard}
        userScore={userScores.N}
      />

      <CustomTableColumn
        title="Kerjasama"
        desc={
          "Kemauan dan kesanggupan untuk bekerjasama dan bertindak kooperatif dengan rekan dalam kelompok ataupun dengan lingkungan"
        }
        minScore={scoreStandards.BStandard}
        userScore={userScores.B}
      />

      <CustomTableColumn
        title="Hubungan Interpersonal"
        desc={
          "Kesanggupan untuk menghadapi bermacam-macam orang secara efektif dalam berbagai situasi"
        }
        minScore={scoreStandards.SStandard}
        userScore={userScores.S}
      />

      <CustomTableColumn
        title="Agresifitas Verbal"
        desc={
          "Potensial atau kecenderungan perilaku akan bersikap agresif secara verbal yang akan muncul pada kondisi tertentu atau potensi melakukan persuasi negatif terhadap rekan atau lingkungan kerjanya"
        }
        minScore={scoreStandards.KStandard}
        userScore={userScores.K}
      />
    </>
  );
}
