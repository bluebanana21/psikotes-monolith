import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAlert } from "@/components/alert";
import {
  LiaGraduationCapSolid,
  LiaKeySolid,
  LiaUser,
} from "react-icons/lia";
import StepsProgress from "@/components/stepproggress";

// Define the user data type
interface UserData {
  id: number;
  name: string;
  email: string;
  password: string;
  jenisKelamin: string;
  education: string;
  clientId: number | null;
  positionId: number | null;
  DoB: string;
  PoB: string;
  role: string;
  status: string;
}

function UserRegister() {
  const [name, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("");
  const [DoB, setDoB] = useState("");
  const [pendidikan, setPendidikan] = useState("");
  const [currentStep, setCurrentStep] = useState(1);
  const [userData, setUserData] = useState<UserData | null>(null);
  const { token, email } = useParams()
  const { showAlert } = useAlert();
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:3005/verify/${token}/${email}`);
    fetch(`http://localhost:3005/get-user-email/${email}`)
      .then((res) => res.json())
      .then((data) => {
        setUserData(data.data)
      })
      .catch(error => console.error(`error fetching users ${error}`));
  }, [token, email]);

  if (!userData) {
    return (<div>Loading user data...</div>)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://localhost:3005/api/user-register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, password, gender, DoB, pendidikan, email })
      });

      if (response.ok) {
        const data = await response.json();
        console.log("user registration finished");

        // The backend should return the JWT token
        if (data.token) {
          localStorage.setItem('token', data.token);
        }

        navigate("/user/modul");
        setCurrentStep(currentStep + 1)
      } else {
        console.log("user failed to register");
        showAlert("Failed to finish registration", "error")
      }

      console.log(response)
      console.log(`name is ${name}`)
      console.log(`password is ${password}`)
      console.log(`gender is ${gender}`)
      console.log(`DoB is ${DoB}`)
      console.log(`pendidikan is ${pendidikan}`)
      console.log(`email is ${email}`)
    }
    catch (error) {
      console.error("Registration error:", error);
      showAlert("Something went wrong. Please try again.", "error");
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-primary-slate">
      <div className="card w-1/3 bg-base-100 shadow-xl p-6">
        <h2 className="text-2xl font-bold text-center p-6">Register form</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <label className="input input-bordered w-full">
            <LiaUser />
            <input
              type="text"
              placeholder="Username"
              value={name}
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
            <select defaultValue="Laki-laki" value={gender} onChange={(e) => setGender(e.target.value)}>
              <option hidden={true}>Gender</option>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </label>

          <div className="flex gap-4">
            <input
              type="date"
              placeholder="Tanggal lahir"
              value={DoB}
              className="input input-bordered w-1/2"
              onChange={(e) => setDoB(e.target.value)}
            />

            <label className="select ">
              <LiaGraduationCapSolid className="w-1/7" />
              <select defaultValue={"SMA"} value={pendidikan} onChange={(e) => setPendidikan(e.target.value)} >
                <option hidden={true}>Pendidikan</option>
                <option value="SMA">SMA</option>
                <option value="SMK">SMK</option>
                <option value="S1">S1</option>
                <option value="S2">S2</option>
                <option value="S3">S3</option>
                <option value="D4">D4</option>
              </select>
            </label>
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full"
          >
            Register
          </button>
        </form>
      </div>

      <div className="">
        <StepsProgress currentStep={currentStep} />
      </div>

    </div>
  );
}

export default UserRegister;
