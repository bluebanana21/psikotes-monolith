import ModulDeskripsiLayout from "@/layout/ModulDeskripsiLayout";
import { div } from "framer-motion/client";
import { useParams, useNavigate } from "react-router-dom";

function ModulDeskripsi() {
  const { id } = useParams();
  const navigate = useNavigate();

  const modulData: Record<
    string,
    { title: string; description: string; duration: string; questions: number }
  > = {
    "1": {
      title: "Kemampuan Verbal",
      description:
        "blaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      duration: "40 menit",
      questions: 15,
    },
    "2": {
      title: "Kemampuan Verbal",
      description:
        "blaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
      duration: "40 menit",
      questions: 15,
    },
  };

  const data = modulData[id ?? "1"];

  const handleMulai = () => {
    navigate(`/user/modul${id}`);
  };

  return (
    <div className="px-6 md:px-20 py-10">
      <div id="header" className="text-center mb-8">
        <h1 className="text-3xl font-bold">
            Deskripsi Modul {data?.title}
        </h1>
        <p className="text-base text-base-content w-1/2">
            {data?.description}
        </p>
      </div>

      <ModulDeskripsiLayout
        leftContent={
            <>
            <div className="card bg-base-100 shadow-lg p-6">
                <h2 className="card-title text-lg font-semibold">Tujuan Assesment</h2>
                <ul className="list-dist list-inside text-sm text-base-content">
                  <li>test test test test etste tstets etusewgge.</li>
                  <li>tes tes te st stesgdw dxas sa asdasdaw.</li>
                </ul>
            </div>

            <div className="card bg-base-100 shadow-lg p-6">
              <h2 className="card-title text-lg font-semibold">Test</h2>
              <p className="text-sm text-base-content">
                tes tes tes tes tes tes
              </p>
            </div>
            </>
        }

        rightContent={
          <div className="card bg-base-100 shadow-lg p-6">
              <h2 className="card-title text-lg font-semibold">Test 3</h2>
              <p className="text-sm text-base-content">
                waktu pengerjaan: {data?.duration} <br />
                jumlah soal: {data?.questions}
              </p>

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
