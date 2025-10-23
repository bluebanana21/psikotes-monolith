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
      type: string;
      level: string;
      function: string;
      duration: string;
      questions: number;
    }
  > = {
    "1": {
      title: "Kemampuan Verbal",
      description: "",
      duration: "40 menit",
      type: "All type",
      level: "All level",
      function: "All Fungtion",
      questions: 15,
    },
    "2": {
      title: "Kemampuan Verbal",
      description: "",
      type: "All type",
      level: "All level",
      function: "All Fungtion",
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
        <h1 className="text-3xl font-bold">Deskripsi Modul {data?.title}</h1>
        <p className="text-base text-base-content w-1/2">{data?.description}</p>
      </div>

      <ModulDeskripsiLayout
        leftContent={
          <>
            <div className="card bg-base-100 shadow-lg p-6">
              <h2 className="card-title text-lg font-semibold">
                Tujuan Assesment
              </h2>
              <ul className="list-dist list-inside text-sm text-base-content">
                <li>
                  Lorem ipsum dolor sit amet consectetur adipiscing elit.
                  Quisque faucibus ex sapien vitae pellentesque sem placerat. In
                  id cursus mi pretium tellus duis convallis. Tempus leo eu
                  aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus
                  nec metus bibendum egestas. Iaculis massa nisl malesuada
                  lacinia integer nunc posuere. Ut hendrerit semper vel class
                  aptent taciti sociosqu. Ad litora torquent per conubia nostra
                  inceptos himenaeos..
                </li>
                <li>
                  Lorem ipsum dolor sit amet consectetur adipiscing elit.
                  Quisque faucibus ex sapien vitae pellentesque sem placerat. In
                  id cursus mi pretium tellus duis convallis. Tempus leo eu
                  aenean sed diam urna tempor. Pulvinar vivamus fringilla lacus
                  nec metus bibendum egestas. Iaculis massa nisl malesuada
                  lacinia integer nunc posuere. Ut hendrerit semper vel class
                  aptent taciti sociosqu. Ad litora torquent per conubia nostra
                  inceptos himenaeos..
                </li>
              </ul>
            </div>

            <div className="card bg-base-100 shadow-lg p-6">
              <h2 className="card-title text-lg font-semibold">Test</h2>
              <p className="text-sm text-base-content">
                Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque
                faucibus ex sapien vitae pellentesque sem placerat. In id cursus
                mi pretium tellus duis convallis. Tempus leo eu aenean sed diam
                urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum
                egestas. Iaculis massa nisl malesuada lacinia integer nunc
                posuere. Ut hendrerit semper vel class aptent taciti sociosqu.
                Ad litora torquent per conubia nostra inceptos himenaeos.
              </p>
            </div>

            <div className="card bg-base-100 shadow-lg p-6">
              <h2 className="card-title text-lg font-semibold">Test</h2>
              <p className="text-sm text-base-content">
                Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque
                faucibus ex sapien vitae pellentesque sem placerat. In id cursus
                mi pretium tellus duis convallis. Tempus leo eu aenean sed diam
                urna tempor. Pulvinar vivamus fringilla lacus nec metus bibendum
                egestas. Iaculis massa nisl malesuada lacinia integer nunc
                posuere. Ut hendrerit semper vel class aptent taciti sociosqu.
                Ad litora torquent per conubia nostra inceptos himenaeos.
              </p>
            </div>
          </>
        }
        rightContent={
          <div className="card bg-base-100 shadow-lg p-6">
            <h2 className="card-title text-lg font-semibold">Test 3</h2>
            <div className="flex flex-col text-sm text-base-content p-1 space-y-2">
              <span className="flex items-center gap-2">
                <LiaChartBar/> waktu pengerjaan: {data?.duration}
              </span>

              <span className="flex items-center gap-2">
                <LiaClock/> jumlah soal: {data?.questions}
              </span>

              <span className="flex items-center gap-2">
                <LiaChartBar/> Type: {data?.type}
              </span>

              <span className="flex items-center gap-2">
                <LiaChartBar/> Job level: {data?.level}
              </span>

              <span className="flex items-center gap-2">
                <LiaSuitcaseSolid/> Job fungsi: {data?.function}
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
