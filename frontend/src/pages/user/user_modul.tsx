import { useState } from "react";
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

  return (
    <div className="">
      <div className="flex justify-center items-center p-8 gap-20">
        <div className="card w-96 bg-base-100 card-lg shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Large Card</h2>
            <p>
              A card component has a figure, a body part, and inside body there
              are title and actions parts
            </p>
          </div>
          <div className="w-full h-20 rounded-b-l bg-my-gradient">
            <div className="justify-end card-actions">
              <button className="btn btn-primary">Buy Now</button>
            </div>
          </div>
        </div>

        <div className="card w-96 bg-base-100 card-lg shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Large Card</h2>
            <p>
              A card component has a figure, a body part, and inside body there
              are title and actions parts
            </p>
          </div>
          <div className="w-full h-20 rounded-b-l bg-my-gradient">
            <div className="justify-end card-actions">
              <button className="btn btn-primary">Buy Now</button>
            </div>
          </div>
        </div>

        
      </div>
      <StepsProgress currentStep={currentStep}/>
    </div>
  );
}

export default UserModul;
