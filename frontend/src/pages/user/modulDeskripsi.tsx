import ModulDeskripsiLayout from "@/layout/ModulDeskripsiLayout";
import { div } from "framer-motion/client";
import { LiaChartBar, LiaClock, LiaSuitcaseSolid } from "react-icons/lia";
import { useParams, useNavigate } from "react-router-dom";

function ModulDeskripsi() {
  const { id } = useParams();
  const navigate = useNavigate();

  const modulData: Record<
    string,
    {
      title: string;
      description: string;
      measurement: string[];
      capability: string[];
      type: string;
      level: string;
      function: string;
      duration: string;
      questions: number;
    }
  > = {
    "1": {
      title: "Cognitive Ability",
      description: "Cognitive Ability bertujuan untuk mengukur kecerdasan umum dan kemampuan Cognitive",
      measurement: [
        "Kemampuan berpikir abstrak",
        "Penalaran logis nonverbal",
        "Pola, bentuk, dan hubungan visual"
      ],
      capability: [
        "Fluid intelligence (Gf): kemampuan berpikir logis dan memecahkan masalah baru",
        "Analytical reasoning: kecepatan memahami pola dan hubungan kompleks",
        "Visual problem-solving: kemampuan mengorganisasi informasi visual menjadi solusi"
      ],
      duration: "40 menit",
      type: "All type",
      level: "All level",
      function: "All Fungtion",
      questions: 50,
    },
    "2": {
      title: "Kostick",
      description: "Menilai kecenderungan perilaku dan karakteristik kepribadian individu dalam konteks kerja dan interaksi sosial.",
      measurement: [
        "Preferensi perilaku (aktif/pasif, logis/emosional)",
        "Orientasi terhadap tugas, orang, dan hasil",
        "Kecenderungan pengambilan keputusan"
      ],
      capability: [
        "Work behavior tendencies: gaya kerja dan peran dominan dalam tim",
        "Interpersonal dynamics: cara individu berinteraksi, memimpin, atau mengikuti",
        "Self-regulation and motivation: kestabilan emosi dan dorongan internal terhadap tugas"
      ],
      type: "All type",
      level: "All level",
      function: "All Fungtion",
      duration: "40 menit",
      questions: 90,
    },
  };

  const data = modulData[id ?? "1"];

  const handleMulai = () => {
    navigate(`/getSurvey/${id}`);
  };

  return (
    <div className="px-6 md:px-20 py-10">
      <div id="header" className="text-center mb-8">
        <h1 className="text-3xl font-bold">Deskripsi Modul {data?.title}</h1>
      </div>

      <ModulDeskripsiLayout
        leftContent={
          <>
            <div className="card bg-base-100 rounded-xl shadow-sm p-6 gap-2">
              <h2 className="card-title text-lg font-semibold">
                Tujuan Assesment
              </h2>
              <ul className="list-dist list-inside text-sm text-base-content">
                <li>
                  {data?.description}
                </li>
                <li>

                </li>
              </ul>
            </div>

            <div className="card bg-base-100 rounded-xl shadow-sm p-6 gap-2">
              <h2 className="card-title text-lg font-semibold">Element of Measurement</h2>
              <ul className="list-disc list-inside text-sm text-base-content space-y-1">
                {data?.measurement.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}

              </ul>
            </div>

            <div className="card bg-base-100 rounded-xl shadow-sm p-6 gap-1">
              <h2 className="card-title text-lg font-semibold">Measured Capabilites</h2>
              <ul className="list-disc list-inside text-sm text-base-content space-y-1">
                {data?.capability.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}

              </ul>
            </div>
          </>
        }
        rightContent={
          <div className="card bg-base-100 rounded-xl shadow-sm p-6">
            <h2 className="card-title text-lg font-semibold">Test {data?.title}</h2>
            <div className="flex flex-col text-sm text-base-content p-1 space-y-2">
              <span className="flex items-center gap-2">
                <LiaChartBar size="24" /> waktu pengerjaan: {data?.duration}
              </span>

              <span className="flex items-center gap-2">
                <LiaClock size="24" /> jumlah soal: {data?.questions}
              </span>

              <span className="flex items-center gap-2">
                <LiaChartBar size="24" /> Type: {data?.type}
              </span>

              <span className="flex items-center gap-2">
                <LiaChartBar size="24" /> Job level: {data?.level}
              </span>

              <span className="flex items-center gap-2">
                <LiaSuitcaseSolid size="24" /> Job fungsi: {data?.function}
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
