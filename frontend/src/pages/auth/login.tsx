import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAlert } from "../../components/alert";
import { motion } from "framer-motion";
import bgImage from "../../pic/persada.jpg";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { showAlert } = useAlert();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3005/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("userId", data.user.id);
        localStorage.setItem("role", data.user.role);
        localStorage.setItem("token", data.token);

        console.log("Token disimpan:", localStorage.getItem("token"));
        console.log("Role disimpan:", localStorage.getItem("role"));

        if (data.user.role === "super_admin" || data.user.role == "admin") {
          showAlert("selamat datang super admin", "success");
          setTimeout(() => navigate("/super-admin/super-dashboard"), 3000);
        } else {
          showAlert("selamat datang user!", "success");
          if (data.user.modul1Auth == 0 && data.user.modul2Auth == 0) {
            localStorage.setItem("modul1Done", "true");
            localStorage.setItem("modul2Done", "true");
          } else if (data.user.modul1Auth == 1 && data.user.modul2Auth == 0) {
            localStorage.setItem("modul1Done", "false");
            localStorage.setItem("modul2Done", "false");
          } else if (data.user.modul1Auth == 0 && data.user.modul2Auth == 1) {
            localStorage.setItem("modul1Done", "true");
            localStorage.setItem("modul2Done", "false");
          }

          setTimeout(() => navigate("/user/modul"), 3000);
        }
      } else {
        const message = await response.text();
        console.log(message);
        showAlert("Account details invalid.", "error");
      }
    } catch (error) {
      console.error("Login error:", error);
      showAlert("Something went wrong. Please try again.", "error");
    }
  };

  return (
    <div
      className="flex items-center justify-center min-h-screen relative overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none blur-2xl z-10">
        <svg
          id="visual"
          viewBox="0 0 900 900"
          width="900"
          height="700"
          version="1.1"
          z={1}
        >
          <g transform="translate(455.705371245444 414.2796022504532)">
            <motion.path
              d="M251.8 -249.6C291.5 -212.1 264.7 -106.1 243.6 -21.1C222.5 63.9 207.1 127.8 167.4 194.9C127.8 262.1 63.9 332.5 -6.4 338.9C-76.6 345.3 -153.2 287.5 -200.4 220.4C-247.5 153.2 -265.3 76.6 -276.3 -11.1C-287.4 -98.8 -291.9 -197.5 -244.7 -235C-197.5 -272.5 -98.8 -248.8 3.7 -252.4C106.1 -256.1 212.1 -287.1 251.8 -249.6"
              fill="#BB004B"
              animate={{
                d: [
                  "M251.8 -249.6C291.5 -212.1 264.7 -106.1 243.6 -21.1C222.5 63.9 207.1 127.8 167.4 194.9C127.8 262.1 63.9 332.5 -6.4 338.9C-76.6 345.3 -153.2 287.5 -200.4 220.4C-247.5 153.2 -265.3 76.6 -276.3 -11.1C-287.4 -98.8 -291.9 -197.5 -244.7 -235C-197.5 -272.5 -98.8 -248.8 3.7 -252.4C106.1 -256.1 212.1 -287.1 251.8 -249.6",
                  "M177.3 -145.9C246.1 -108.4 329.5 -54.2 340.3 10.7C351 75.7 289 151.3 220.2 189.7C151.3 228 75.7 229 -15.2 244.2C-106.1 259.4 -212.1 288.8 -270.6 250.5C-329.1 212.1 -340.1 106.1 -333.8 6.2C-327.6 -93.6 -304.1 -187.1 -245.6 -224.6C-187.1 -262.2 -93.6 -243.6 -19.7 -223.9C54.2 -204.2 108.4 -183.4 177.3 -145.9",
                  "M225.3 -226.6C284.6 -165.9 320.3 -83 331.8 11.5C343.4 106.1 330.8 212.1 271.5 277C212.1 341.8 106.1 365.4 26.5 338.9C-53 312.4 -106.1 235.7 -146.9 170.9C-187.7 106.1 -216.4 53 -235.7 -19.3C-255 -91.7 -265 -183.4 -224.2 -244C-183.4 -304.7 -91.7 -334.4 -4.4 -330C83 -325.6 165.9 -287.3 225.3 -226.6",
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
      <div className="card w-1/3 text-center bg-base-100 rounded-3xl shadow-xl p-10 z-20">
        <h2 className="text-2xl font-bold p-4 gap-2 mb-10">
          Login
          <p className="text-sm font-light">
            {" "}
            Welcome back! Access your dashboard below{" "}
          </p>
        </h2>

        <div className="flex justify-center">
          <img
            src="https://persada.id/assets/img/logo_persada.png"
            alt="Logo"
            className="justify-center w-40"
          />
        </div>
        <form onSubmit={handleSubmit} className="space-y-2">
          <fieldset className="fieldset">
            <legend className="fieldset-legend text-start">Email</legend>
            <div className="input input-bordered flex item-center validator w-full">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </g>
              </svg>
              <input
                type="text"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="grow peer validator"
                required
                minLength={3}
                maxLength={30}
                pattern="[A-Za-z0-9-]+"
              />
            </div>
          </fieldset>

          <fieldset className="fieldset">
            <legend className="fieldset-legend text-start">Password</legend>
            <div className="input input-bordered w-full input-validator">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor"
                >
                  <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"></path>
                  <circle
                    cx="16.5"
                    cy="7.5"
                    r=".5"
                    fill="currentColor"
                  ></circle>
                </g>
              </svg>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="grow"
                minLength={8}
                pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
              />
            </div>
            <a href="/forgot_password" target="_blank">
              Forgot your password?
            </a>
          </fieldset>

          <button type="submit" className="btn btn-primary w-1/2 rounded-3xl">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
