import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAlert } from "@/components/alert";

function Login() {
  const [username, setUsername] = useState("");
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
        body: JSON.stringify({ email: username, password }),
      });

      if (response.ok) {
        const data = await response.json();
        localStorage.setItem("role", data.user.role);
        localStorage.setItem("token", data.token);

        console.log("Token disimpan:", localStorage.getItem("token"));
        console.log("Role disimpan:", localStorage.getItem("role"));

        if (data.user.role === "super_admin") {
          showAlert("selamat datang super admin", "success");
          setTimeout(() => navigate("/super-admin/super-dashboard"), 3000);
        } else {
          showAlert("selamat datang admin!", "success");
          setTimeout(() => navigate("/admin/dashboard"), 3000);
        }
      } else {
        const message = await response.text();
        showAlert("Username or password invalid", "error");
      }
    } catch (error) {
      console.error("Login error:", error);
      showAlert("Something went wrong. Please try again.", "error");
    }
  };

  return (
      <div className="flex items-center justify-center min-h-screen bg-base-200">
        <div className="card w-96 bg-base-100 shadow-xl p-6">
          <h2 className="text-2xl font-bold text-center mb-4">Login Admin</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="input input-bordered w-full"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="input input-bordered w-full"
            />
            <button type="submit" className="btn btn-primary w-full">
              Login
            </button>
          </form>
        </div>
      </div>
  );
}

export default Login;
