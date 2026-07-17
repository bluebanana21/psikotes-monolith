import type {
  modulType,
  responseType,
} from "../../../../interfaces/interfaces";
import ModulDeskripsiLayout from "../../../../layout/ModulDeskripsiLayout";
import { useEffect, useState } from "react";
import { LiaChartBar, LiaClock, LiaSuitcaseSolid } from "react-icons/lia";
import { useParams, useNavigate } from "react-router-dom";
import DOMPurify from "dompurify";
import { useModal } from "../../../../components/modal/Modal_alert";

function ModulDeskripsi() {
  const [modulResponse, setModulResponse] = useState<responseType>();
  const { id } = useParams();
  const navigate = useNavigate();
  const { confirm } = useModal();

  useEffect(() => {
    const response = fetch(`/api/get-module/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setModulResponse(data);
      })
      .catch((error) => console.error(`error fetching modules ${error}`));
  });

  if (!modulResponse) {
    return <>data not found</>;
  }

  const modulData: modulType = modulResponse.data;

  const handleMulai = async () => {
    if (modulData.quizId == 2) {
      const ok = await confirm({
        intent: "info",
        title: "Instruksi",
        message:
          "Pada test ini akan terdiri dari 90 pasang pernyataan. Pernyataan tersebut berisi tentang sikap dalam situasi kerja.  Anda akan diminta untuk memilih satu pernyataan yang sesuai dengan diri Anda. Jika Anda merasa keduanya tidak sesuai atau keduanya sesuai, Anda tetap diminta untuk memilih satu jawaban. Tidak ada jawaban yang benar ataupun jawaban yang salah dalam tes ini. Silahkan menjawab setiap pernyataan yang ada secara “SPONTAN” dan “SECEPAT MUNGKIN”. Sebelum menjawab coba pikirkan diri Anda dalam situasi bekerja.",
        confirmText: "Lanjut",
        cancelText: "Cancel",
      });

      if (!ok) {
        return;
      }
    }

    navigate(`/Quiz/${modulData.quizId}`);
  };

  return (
    <div className="px-6 md:px-20 py-10">
      <div id="header" className="text-center mb-8">
        {/* <h1 className="text-3xl font-bold">{modulResponse?.data.title}</h1> */}
      </div>

      <ModulDeskripsiLayout
        leftContent={
          <>
            <div className="card bg-base-100 rounded-xl shadow-sm p-6 gap-2">
              <h2 className="card-title text-lg font-semibold">
                Tujuan Assesment
              </h2>
              {
                <div
                  className="module"
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(modulData.tujuanAssessment),
                  }}
                />
              }
            </div>

            {modulData.quizId != 2 && (
              <div className="card bg-base-100 rounded-xl shadow-sm p-6 gap-2">
                <h2 className="card-title text-lg font-semibold">
                  Element of Measurement
                </h2>
                {
                  <div
                    className="module"
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(modulData.elemOfMeasurement),
                    }}
                  />
                }
              </div>
            )}

            <div className="card bg-base-100 rounded-xl shadow-sm p-6 gap-2">
              <h2 className="card-title text-lg font-semibold">Deskripsi</h2>
              {
                <div
                  className="module"
                  dangerouslySetInnerHTML={{
                    __html: DOMPurify.sanitize(modulData.description),
                  }}
                />
              }
            </div>
          </>
        }
        rightContent={
          <div className="card bg-base-100 rounded-xl shadow-sm p-6">
            <h2 className="card-title text-lg font-semibold">
              {modulData.title}
            </h2>

            <div className="flex flex-col text-sm text-base-content p-1 space-y-2">
              <span className="flex items-center gap-2">
                <LiaChartBar size="24" /> waktu pengerjaan:{" "}
                {modulData.waktuPengerjaan}
              </span>

              <span className="flex items-center gap-2">
                <LiaClock size="24" /> jumlah soal: {modulData.jumlahSoal}
              </span>
            </div>

            <button
              className="btn btn-primary mt-4 w-full"
              onClick={handleMulai}
            >
              mulai Mengerjakan
            </button>
          </div>
        }
      />
    </div>
  );
}

export default ModulDeskripsi;
