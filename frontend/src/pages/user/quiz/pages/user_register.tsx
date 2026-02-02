import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAlert } from "../../../../components/alert";
import { LiaGraduationCapSolid, LiaKeySolid, LiaUser } from "react-icons/lia";
import { PiGenderIntersexLight } from "react-icons/pi";
import StepsProgress from "../../../../components/stepproggress";
import { motion } from "framer-motion";
import Webcam from "react-webcam";

export default function UserRegister() {
  const [name, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [gender, setGender] = useState("");
  const [DoB, setDoB] = useState("");
  const [pendidikan, setPendidikan] = useState("");
  const [currentStep, setCurrentStep] = useState(1);
  const { token, email, role } = useParams();
  const { showAlert } = useAlert();
  const openWebcamRef = useRef<any>(null);
  const webcamRef = useRef<Webcam>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:3005/verify/" + token + "/" + email);
    console.log(token);
    localStorage.clear();
    localStorage.setItem("token", token!);
  }, [token, email]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // if (!capturedImage) {
    //   console.log("Please capture image first");
    //   return;
    // }
    try {
      const response = await fetch("http://localhost:3005/api/user-register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          password,
          gender,
          DoB,
          pendidikan,
          email,
          role,
          capturedImage,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("user registration finished");

        // Get JWT token from backend
        if (data.token) {
          localStorage.setItem("token", data.token);
          localStorage.setItem("userId", data.userId);
        }

        if (role == "user") {
          navigate("/user/modul");
          setCurrentStep(currentStep + 1);
        } else {
          navigate("/");
        }
      } else {
        console.log("user failed to register");
        showAlert("Failed to finish registration", "error");
      }

      console.log(response);
    } catch (error) {
      console.error("Registration error:", error);
      showAlert("Something went wrong. Please try again.", "error");
    }
  };

  const capturePhoto = useCallback(() => {
    if (!webcamRef.current) {
      setError("Webcam not available");
      return;
    }

    const imageSrc = webcamRef.current.getScreenshot();
    if (imageSrc) {
      setCapturedImage(imageSrc);
      setError(null);
      console.log("Photo captured successfully");
    }
  }, []);

  const openCamera = () => {
    openWebcamRef.current?.showModal();
  };

  const resetCapture = () => {
    setCapturedImage(null);
    setError(null);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen relative overflow-hidden bg-primary-slate">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none blur-2xl z-10">
        <svg
          id="visual"
          viewBox="0 0 900 900"
          width="900"
          height="900"
          version="1.1"
          z={1}
        >
          <g transform="translate(455.705371245444 414.2796022504532)">
            <motion.path
              d="M251.8 -249.6C291.5 -212.1 264.7 -106.1 243.6 -21.1C222.5 63.9 207.1 127.8 167.4 194.9C127.8 262.1 63.9 332.5 -6.4 338.9C-76.6 345.3 -153.2 287.5 -200.4 220.4C-247.5 153.2 -265.3 76.6 -276.3 -11.1C-287.4 -98.8 -291.9 -197.5 -244.7 -235C-197.5 -272.5 -98.8 -248.8 3.7 -252.4C106.1 -256.1 212.1 -287.1 251.8 -249.6"
              fill="#BB004B"
              animate={{
                d: [
                  "M174.5 -154.6C224.5 -124.5 262.2 -62.2 249.4 -12.8C236.5 36.5 173.1 73.1 123.1 105.1C73.1 137.1 36.5 164.5 0.6 163.9C-35.4 163.4 -70.7 134.7 -118.9 102.7C-167 70.7 -228 35.4 -243.3 -15.3C-258.7 -66 -228.3 -132 -180.2 -162.2C-132 -192.3 -66 -186.7 -1.9 -184.8C62.2 -182.9 124.5 -184.8 174.5 -154.6",
                  "M153.2 -154.4C192.4 -114.1 213.7 -57 214.6 0.9C215.6 58.9 196.2 117.9 157 142.9C117.9 167.9 58.9 158.9 5.4 153.5C-48.1 148.1 -96.2 146.2 -146.2 121.2C-196.2 96.2 -248.1 48.1 -245.7 2.4C-243.4 -43.4 -186.7 -86.7 -136.7 -127.1C-86.7 -167.4 -43.4 -204.7 6.8 -211.5C57 -218.4 114.1 -194.7 153.2 -154.4",
                  "M127.8 -128.3C177.3 -78.3 237.1 -39.1 235.2 -1.9C233.4 35.4 169.7 70.7 120.2 97C70.7 123.4 35.4 140.7 -4.5 145.2C-44.3 149.6 -88.6 141.3 -121.3 115C-154 88.6 -175 44.3 -184.3 -9.3C-193.6 -62.9 -191.2 -125.9 -158.5 -175.9C-125.9 -225.9 -62.9 -262.9 -11.9 -251C39.1 -239.1 78.3 -178.3 127.8 -128.3",
                ],
                fill: ["#f22f2f", "#6ccc6e", "#fcdf38", "#8ee1f2"],
              }}
              transition={{
                repeat: Infinity,
                repeatType: "reverse",
                ease: "easeInOut",
                duration: 5,
              }}
            />
          </g>
        </svg>
      </div>
      <div className="card w-1/3 bg-base-100 text-center shadow-xl rounded-3xl p-10 z-20">
        <h2 className="text-2xl font-bold text-center p-4">
          Register form
          <p className="text-sm font-light">
            Welcome back! Access your dashboard below
          </p>
        </h2>
        <form className="space-y-2 " onSubmit={handleSubmit}>
          {/* Webcam component */}
          <dialog
            ref={openWebcamRef}
            className="modal modal-bottom sm:modal-middle"
          >
            <div className="card bg-base-100 shadow-xl">
              <div className="card-body">
                <h1 className="card-title justify-center">
                  Tolong memastikan anda menghadap kamera dan muka anda terlihat
                  jelas pada kamera, Lepaskan masker, pakai pencahayaan yang
                  memadai. Pastikan hanya muka anda yang terekam.
                </h1>
                {/* Error Display */}
                {error && (
                  <div className="alert alert-error mb-6">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="stroke-current shrink-0 h-6 w-6"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                    <span>{error}</span>
                  </div>
                )}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="card bg-base-100 shadow-xl">
                    <div className="card-body">
                      <h2 className="card-title">Webcam</h2>
                      <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden flex items-center justify-center">
                        <Webcam
                          ref={webcamRef}
                          audio={false}
                          screenshotFormat="image/jpeg"
                          videoConstraints={{
                            width: 1280,
                            height: 720,
                            facingMode: "user",
                          }}
                          className="w-200 h-full object-cover"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Captured image section */}
                  <div className="card bg-base-100 shadow-xl">
                    <div className="card-body">
                      <h2 className="card-title">Captured Image</h2>
                      <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden flex items-center justify-center">
                        {capturedImage ? (
                          <img
                            src={capturedImage}
                            alt="Captured"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <p className="text-gray-400">No image captured yet</p>
                        )}
                      </div>
                      <div className="card-actions justify-end mt-4">
                        <button
                          onClick={() => resetCapture()}
                          className="btn btn-primary"
                        >
                          Reset
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="card-actions justify-center">
                  {capturedImage ? (
                    <>
                      <button disabled className="btn rounded-3xl ">
                        capture Photo
                      </button>
                      <button
                        type="submit"
                        className="btn btn-primary rounded-3xl "
                      >
                        Register
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => capturePhoto()}
                        className="btn btn-primary rounded-3xl "
                      >
                        Capture Photo
                      </button>
                      <button disabled className="btn rounded-3xl ">
                        Register
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </dialog>
          {/*  */}

          <fieldset className="fieldset">
            <legend className="fieldset-legend text-start">Name</legend>
            <label className="input input-bordered w-full">
              <LiaUser />
              <input
                type="text"
                placeholder="Username"
                value={name}
                onChange={(e) => setUsername(e.target.value)}
              />
            </label>
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend text-start">Password</legend>
            <label className="input validator w-full ">
              <LiaKeySolid />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
          </fieldset>
          <p className="validator-hint hidden">
            Must be more than 8 characters, including
            <br />
            At least one number <br />
            At least one lowercase letter <br />
            At least one uppercase letter
          </p>

          <fieldset className="fieldset">
            <legend className="fieldset-legend text-start">
              Jenis kelamin
            </legend>
            <label className="select flex items-center w-full relative">
              <PiGenderIntersexLight className="absolute left pointer-events-none" />
              <select
                className="pl-10"
                defaultValue="Laki-laki"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option hidden={true}>Jenis kelamin</option>
                <option value="Laki-laki">Laki-laki</option>
                <option value="Perempuan">Perempuan</option>
              </select>
            </label>
          </fieldset>

          <div className="grid auto-cols-fr grid-flow-col gap-4">
            <fieldset className="fieldset">
              <legend className="fieldset-legend text-start">
                Tanggal lahir
              </legend>
              <input
                type="date"
                placeholder="Tanggal lahir"
                value={DoB}
                className="input input-bordered w-full"
                onChange={(e) => setDoB(e.target.value)}
              />
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend text-start">Pendidikan</legend>
              <label className="select flex items-center w-full relative">
                <LiaGraduationCapSolid className="absolute left pointer-events-none" />
                <select
                  className="pl-10"
                  defaultValue={"SMA"}
                  value={pendidikan}
                  onChange={(e) => setPendidikan(e.target.value)}
                >
                  <option hidden={true}>Pendidikan</option>
                  <option value="SMA">SMA</option>
                  <option value="SMK">SMK</option>
                  <option value="S1">S1</option>
                  <option value="S2">S2</option>
                  <option value="S3">S3</option>
                  <option value="D4">D4</option>
                </select>
              </label>
            </fieldset>
          </div>

          <button
            onClick={openCamera}
            type="button"
            className="btn btn-primary rounded-3xl w-full mt-5"
          >
            Verify
          </button>
          {/* 
          <button
            type="submit"
            className="btn btn-primary rounded-3xl w-full mt-5"
          >
            Register
          </button> */}
        </form>
      </div>
      {role == "user" ? (
        <div className="w-1/2">
          <StepsProgress currentStep={currentStep} />
        </div>
      ) : null}
    </div>
  );
}
