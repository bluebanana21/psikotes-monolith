import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { v4 as uuidv4 } from "uuid";

const getModule = () => {
  return useQuery({
    queryKey: ["modules"],
    queryFn: async () => {
      const res = await fetch("/api/get-module");
      if (!res.ok) {
        throw new Error("Failed to fetch module data");
      }
      return await res.json();
    },
  });
};

function QuizList() {
  const { data: moduleR, isLoading: moduleLoading } = getModule();
  const navigate = useNavigate();

  if (moduleLoading) {
    return <h1>laodin...</h1>;
  }
  console.log(moduleR);

  const moduleList = moduleR.data.map((module: any) => (
    <div className="card w-96 bg-base-100 card-md shadow-sm" key={uuidv4()}>
      <div className="card-body">
        <h2 className="card-title">{module.title}</h2>
        <p>{module.description}</p>
        <div className="justify-end card-actions">
          <button
            className="btn btn-primary"
            type="button"
            onClick={() => {
              navigate(`/user/modul-deskripsi/${module.id}`);
            }}
          >
            See details
          </button>
        </div>
      </div>
    </div>
  ));

  return moduleList;
}

export default QuizList;
