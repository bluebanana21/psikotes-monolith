import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAlert } from "@/components/alert";
import {
  LiaGraduationCapSolid,
  LiaKeySolid,
  LiaTransgenderSolid,
  LiaUser,
} from "react-icons/lia";
import StepsProgress from "@/components/stepproggress";

function UserModul() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [currentStep, setCustomStep] = useState(2);
  const { showAlert } = useAlert();
  const navigate = useNavigate();

  const [progress, setProgress] = useState({
    modul1Done: localStorage.getItem("modul1Done") === "true",
    modul2Done: localStorage.getItem("modul2Done") === "true"
  });

  useEffect(() => {
    const handleStorageChange = () => {
      setProgress({
        modul1Done: localStorage.getItem("modul1Done") === "true",
        modul2Done: localStorage.getItem("modul2Done") === "true"
      });
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [])

  return (
    <div className="">

      <div className="card bg-base-100 w-full h-25 shadow-sm rounded-xl items-start p-2 ">

      </div>
      <div className="flex justify-center items-center p-8 gap-20">
        <div className="card w-1/4 bg-base-100 card-lg shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Modul 1</h2>
            <p>
              A card component has a figure, a body part, and inside body there
              are title and actions parts
            </p>
          </div>
          <div className="w-full h-20 rounded-b-l bg-my-gradient">
            <div className="justify-end card-actions">
              <button 
              className="btn btn-primary"
              onClick={() => navigate("/user/modul-deskripsi/1")}
              disabled={progress.modul1Done}
              >
                {progress.modul1Done ? "selesai" : "mulai"}
              </button>
            </div>
          </div>
        </div>

        <div className="card w-1/4 bg-base-100 card-lg shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Modul 2</h2>
            <p>
              A card component has a figure, a body part, and inside body there
              are title and actions parts
            </p>
          </div>
          <div className="w-full h-20 rounded-b-l bg-my-gradient">
            <div className="justify-end card-actions">
              <button 
              className="btn btn-primary"
              onClick={() => {
                if (progress.modul1Done && !progress.modul2Done) navigate("/user/modul-deskripsi/2");
              }}
                disabled={!progress.modul1Done || progress.modul2Done}
              >
                {!progress.modul1Done 
                ? "Locked" 
                : progress.modul2Done
                ? "selesai"
                : "Mulai"}
              </button>
            </div>
          </div>
        </div>

        
      </div>
      <StepsProgress currentStep={
        progress.modul2Done
        ? 3
        : progress.modul1Done 
        ? 2 
        : 1
      }
    />

    {progress.modul2Done && (
      <div className="flex justify-center mt-6">
        <button 
        className="btn btn-error"
        onClick={() => {
          localStorage.removeItem("modul1Done");
          localStorage.removeItem("modul2Done");
          navigate("/user_register");
          window.location.reload();
        }}
        >
          Reset
        </button>
      </div>
    )}
    </div>
  );
}

export default UserModul;

