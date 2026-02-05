import { FaArrowRightLong } from "react-icons/fa6";
import TableData from "../../components/tables";
import { useBreadcrumb } from "../../context/breadcrumbContext";
import type { modulType, responseType } from "../../interfaces/interfaces";
import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import { BiSolidEditAlt } from "react-icons/bi";

const superQuiz = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const [modulResponse, setModulResponse] = useState<responseType>();
  const navigate = useNavigate();

  const buttonStyle: CSSProperties = {
    "--btn-text": "#1F8DB2",
    "--btn-text-hover": "#fff9e6",
    "--btn-icon": "#166681",
    "--btn-icon-hover": "#ffb703",
    "--btn-bg": "#1F8DB2",
    "--btn-bg-hover": "#7645FF",
  } as CSSProperties;

  useEffect(() => {
    setBreadcrumbs([{ label: "Quiz Data", path: "/super-admin/super-quiz" }]);

    fetch("http://localhost:3005/api/get-module/")
      .then((res) => res.json())
      .then((data) => {
        setModulResponse(data);
      })
      .catch((error) => console.error(`error fetching clients${error}`));
  }, []);

  var quizData = modulResponse?.data?.map((quiz: modulType) => ({
    id: quiz.id,
    title: quiz.title,
    desc: quiz.description,
    tujuanAssessment: quiz.tujuanAssessment,
    elemOFMeasurement: quiz.elemOfMeasurement,
    measuredCapabilities: quiz.measuredCapabilities,
    waktuPengerjaan: quiz.waktuPengerjaan,
    jumlahSoal: quiz.jumlahSoal,
    quizId: quiz.quizId,
  }));

  if (!modulResponse) {
    return <div>Quiz not found</div>;
  }

  return (
    <div>
      <TableData
        title="Quiz"
        data={quizData}
        onExport={() => {}}
        columns={[
          { header: "id", accessor: "id" },
          { header: "title", accessor: "title" },
          { header: "description", accessor: "desc" },
          { header: "waktu pengerjaan", accessor: "waktuPengerjaan" },
          { header: "jumlah soal", accessor: "jumlahSoal" },
          { header: "quiz id", accessor: "quizId" },
        ]}
        onSearch={function (value: string): void {
          throw new Error("Function not implemented.");
        }}
        rowActions={(row) => (
          <>
            <button
              className="btn btn-custom-animated-edit right btn-sm flex justify-center items-center w-16 overflow-hidden"
              style={buttonStyle}
              onClick={() => navigate(`${row.id}`)}
            >
                <FaArrowRightLong className="arr-2 " />
                <span className="text arr-2">Edit</span>
                <span className="circle"></span>
                <BiSolidEditAlt className="arr-1" />
            </button>
          </>
        )}
      />
    </div>
  );
};

export default superQuiz;
