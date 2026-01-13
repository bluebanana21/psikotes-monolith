import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAlert } from "@/components/alert";
import StepsProgress from "@/components/stepproggress";
import { LiaUser } from "react-icons/lia";

function UserModul() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { showAlert } = useAlert();
  const navigate = useNavigate();

  const [progress, setProgress] = useState({
    modul1Done: localStorage.getItem("modul1Done") === "true",
    modul2Done: localStorage.getItem("modul2Done") === "true",
  });

  // ----- No back button -----
  useEffect(() => {
    // Push a state to prevent back navigation
    window.history.pushState(null, "", window.location.href);

    const handlePopState = (event: any) => {
      // Prevent going back
      window.history.pushState(null, "", window.location.href);
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);
  // -----------------------

  useEffect

  useEffect(() => {
    const updateProgress = () => {
      setProgress({
        modul1Done: localStorage.getItem("modul1Done") === "true",
        modul2Done: localStorage.getItem("modul2Done") === "true",
      });
    };

    updateProgress();

    const handleVisibilityChange = () => {
      if (!document.hidden) {
        updateProgress();
      }
    };

    const handleFocus = () => {
      updateProgress();
    };

    window.addEventListener("storage", updateProgress);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("storage", updateProgress);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("focus", handleFocus);
    };
  }, []);

  return (
    <div className="flex flex-col items-center px-6 md:px-20 py-10 space-y-10">
      {/* UPPER */}
      <div className="card flex items-start bg-card-gradient w-full max-w-4xl shadow-sm rounded-xl p-6 gap-4 ">
        <div className="flex gap-5">
          <div className="p-3 bg-primary/10 rounded-full">
            <LiaUser size={32} />
          </div>
          <div>
            <h2 className="text-xl font-semibold">
              Selamat Datang, {username}!
            </h2>
            <p>
              Silahkan pilih modul psikotes yang tersedia di bawah untuk
              memulai.
            </p>
          </div>
        </div>
      </div>

      {/* MIDDLE */}
      <div className="flex flex-wrap w-full max-w-5xl justify-center items-stretch gap-10">
        <div className="card w-full sm:w-80 bg-base-100 rounded-xl shadow-sm">
          <div className="card-body">
            <h2 className="card-title text-lg font-semibold">Modul 1</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          <div className="w-full rounded-b-xl bg-base-100 flex items-center justify-end px-4 py-4">
            <button
              className="btn btn-outline btn-accent"
              onClick={() => navigate("/user/modul-deskripsi/1")}
              disabled={progress.modul1Done}
            >
              {progress.modul1Done ? "selesai" : "Lihat Detail"}
            </button>
          </div>
        </div>

        <div className="card w-full sm:w-80 bg-base-100 rounded-xl shadow-sm">
          <div className="card-body">
            <h2 className="card-title text-lg font-semibold">Modul 2</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>
          <div className="w-full rounded-b-xl bg-base-100 flex items-center justify-end px-4 py-4">
            <button
              className="btn btn-outline btn-accent"
              onClick={() => {
                if (progress.modul1Done && !progress.modul2Done)
                  navigate("/user/modul-deskripsi/2");
              }}
              disabled={!progress.modul1Done || progress.modul2Done}
            >
              {!progress.modul1Done
                ? "Locked"
                : progress.modul2Done
                  ? "selesai"
                  : "Lihat Detail"}
            </button>
          </div>
        </div>
      </div>

      {/* MIDDLE */}

      <div className="w-full max-w-5xlh">
        <StepsProgress
          currentStep={progress.modul2Done ? 3 : progress.modul1Done ? 2 : 1}
        />
      </div>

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
