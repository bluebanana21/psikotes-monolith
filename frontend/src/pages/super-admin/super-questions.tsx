import { useBreadcrumb } from "@/context/breadcrumbContext";
import type { responseType } from "@/interfaces/interfaces";
import { useEffect, useRef, useState } from "react";
import type { QuestionType } from "../user/quiz/components/QuizCard/types";
import TableData from "@/components/tables";
import { useNavigate, useParams } from "react-router-dom";
import modulDetail from "./modul-detail";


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
      { label: "modul", path: "/super-admin/super-modul" },
      { label: `modul-deskripsi/${modulId}`, path: `/super-admin/super-modul/${modulId}`},
      { label: `quiz-instruksi`, path: `/super-admin/super-modul/${modulId}/quizInstructions/${quizId}`},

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
        columns={[
          { header: "Id", accessor: "id" },
          { header: "Question text", accessor: "text" },
          { header: "Question image", accessor: "imagePath" },
        ]}
        rowActions={(row) => (
          <>
            <button
              className="btn btn-outline btn-sm btn-info"
              onClick={() => navigate(`question/${row.id}`)}
            >
              Edit
            </button>
          </>
        )}
      />
    </div>
  );
};

export default superQuestions;
