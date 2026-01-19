import { useBreadcrumb } from "@/context/breadcrumbContext";
import type { responseType } from "@/interfaces/interfaces";
import { useEffect, useRef, useState } from "react";
import type { QuestionType } from "../user/quiz/components/QuizCard/types";
import TableData from "@/components/tables";

const superQuestions = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const [questionResponse, setQuestionResponse] = useState<responseType>();
  const wsRef = useRef<WebSocket | null>(null);

  console.log("test for question");

  useEffect(() => {
    fetch("http://localhost:3005/api/question-instructions")
      .then((res) => res.json())
      .then((data) => setQuestionResponse(data))
      .catch((error) => console.error(`error fetching clients${error}`));
  });

  var questionData: any = questionResponse?.data?.map((question: any) => ({
    id: question.id,
    text: question.questionText,
    imagePath: question.imagePath img,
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
      test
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
              onClick={() => editData()}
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
