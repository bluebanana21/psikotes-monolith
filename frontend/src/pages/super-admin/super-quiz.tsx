import TableData from "../../components/tables";
import { useBreadcrumb } from "../../context/breadcrumbContext";
import type { modulType, responseType } from "../../interfaces/interfaces";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const superQuiz = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const [modulResponse, setModulResponse] = useState<responseType>();
  const navigate = useNavigate();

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
              className="btn btn-outline btn-sm btn-info"
              onClick={() => navigate(`${row.id}`)}
            >
              Edit
            </button>
          </>
        )}
      />
    </div>
  );
};

export default superQuiz;
