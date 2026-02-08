import { useBreadcrumb } from "../../context/breadcrumbContext";
import type { responseType } from "../../interfaces/interfaces";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { QuestionType } from "../user/quiz/components/QuizCard/types";
import TableData from "../../components/tables";
import { useNavigate, useParams } from "react-router-dom";
import modulDetail from "./quiz-detail";
import { FaArrowRightLong } from "react-icons/fa6";
import { BiSolidEditAlt } from "react-icons/bi";

  const buttonStyle: CSSProperties = {
    "--btn-text": "#1F8DB2",
    "--btn-text-hover": "#fff9e6",
    "--btn-icon": "#166681",
    "--btn-icon-hover": "#ffb703",
    "--btn-bg": "#1F8DB2",
    "--btn-bg-hover": "#7645FF"
  } as CSSProperties;

const superQuestions = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const [questionResponse, setQuestionResponse] = useState<responseType>();
  const { positionId } = useParams();
  const { modulId, quizId } = useParams();
  const wsRef = useRef<WebSocket | null>(null);
  const navigate = useNavigate();

  console.log("test for question");

  useEffect(() => {
    setBreadcrumbs([
      { label: "quiz", path: "/super-admin/super-quiz" },
      {
        label: `quiz-deskripsi/${quizId}`,
        path: `/super-admin/super-quiz/${quizId}`,
      },
      {
        label: `Quiz-instruksi`,
        path: `/super-admin/super-quiz/${modulId}/quizInstructions/${quizId}`,
      },
    ]);
  }, [setBreadcrumbs]);

  useEffect(() => {
    fetch(`http://localhost:3005/api/question-instructions-by-quiz/${quizId}`)
      .then((res) => res.json())
      .then((data) => setQuestionResponse(data))
      .catch((error) => console.error(`error fetching clients${error}`));
  });

  var questionData: any = questionResponse?.data?.map((question: any) => ({
    id: question.id,
    text: question.questionText,
    imagePath: question.imagePath,
  }));

  const editData = () => {
    return;
  };

  if (!questionResponse) {
    return (
      <>
        <div className="">Data not found</div>
      </>
    );
  }

  function setSearchQuery(query: string): void {
    throw new Error("Function not implemented.");
  }

  return (
    <div>
      <TableData
        title="Clients"
        searchable
        onSearch={(query) => setSearchQuery(query)}
        data={questionData}
        onExport={() => {}}
        columns={[
          { header: "Id", accessor: "id" },
          { header: "Question text", accessor: "text" },
          { header: "Question image", accessor: "imagePath" },
        ]}
        rowActions={(row) => (
          <>
            <button
              className="btn btn-custom-animated-edit right btn-sm  flex justify-center items-center w-16 overflow-hidden"
              style={buttonStyle}
              onClick={() => navigate(`question/${row.id}`)}
            >
      <FaArrowRightLong className="arr-2" />
                <span className="text arr-2">edit</span>
                <span className="circle"></span>
                <BiSolidEditAlt className="arr-1" />
            </button>
          </>
        )}
      />
    </div>
  );
};

export default superQuestions;
