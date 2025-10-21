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

function UserRegister() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [currentStep, setCurrentStep] = useState(1);
  const { showAlert } = useAlert();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-primary-slate">
      <div className="card w-1/3 bg-base-100 shadow-xl p-6">
        <h2 className="text-2xl font-bold text-center p-6">Register form</h2>
        <form className="space-y-4">
          <label className="input input-bordered w-full">
            <LiaUser />
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </label>

          <label className="input validator w-full">
            <LiaKeySolid />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <p className="validator-hint hidden">
            Must be more than 8 characters, including
            <br />
            At least one number <br />
            At least one lowercase letter <br />
            At least one uppercase letter
          </p>

          <label className="select w-full">
            <select defaultValue="Gender">
              <option disabled={true}>Gender</option>
              <option>Laki-laki</option>
              <option>Perempuan</option>
            </select>
          </label>

          

          <div className="flex gap-4">
            <input
              type="date"
              placeholder="Tanggal lahir"
              value={username}
              className="input input-bordered w-1/2"
            />
            {/*input date emang eror kalo value belum diganti*/}

            <label className="select ">
              <LiaGraduationCapSolid className="w-1/7"/>
              <select defaultValue="Pendidikan">
                <option disabled={true}>Pendidikan</option>
                <option>SMA</option>
                <option>SMK</option>
                <option>S1</option>
                <option>S2</option>
                <option>S3</option>
                <option>D4</option>
              </select>
            </label>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full"
            onClick={() => {navigate("/user/user_modul"), setCurrentStep(currentStep + 1)}}
          >
            Login
          </button>
        </form>
      </div>

      <div className="">
        <StepsProgress currentStep={currentStep}/>
      </div>
      
    </div>
  );
}

export default UserRegister;
