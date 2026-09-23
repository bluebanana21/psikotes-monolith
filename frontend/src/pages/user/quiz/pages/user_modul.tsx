import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAlert } from "../../../../components/alert";
import StepsProgress from "../../../test/stepProgress";
import {
  LiaClipboardCheckSolid,
  LiaFlagCheckeredSolid,
  LiaUser,
  LiaUserPlusSolid,
} from "react-icons/lia";
import type {
  modulType,
  responseType,
} from "../../../../interfaces/interfaces";
import { useModal } from "../../../../components/modal/Modal_alert";
import { useQuery } from "@tanstack/react-query";
import { v4 as uuidv4 } from "uuid";

// Example of token before user register after email
// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJlbWFpbCI6Im0uYWZmYW5mYWhyb3ppQHByb3Rvbm1haWwuY29tIiwicm9sZSI6InVzZXIiLCJhc3NpZ25lZE1vZHVsZXMiOlsxLDJdLCJpYXQiOjE3ODkzNjg0MDgsImV4cCI6MTc4OTQ1NDgwOH0.xrFCDJP-tn5mj1bBJ-Qj1Uujsj28UtQ-G1r4x7xczjw
const getModule = (token: any) => {
  return useQuery({
    queryKey: ["modules"],
    queryFn: async () => {
      const res = await fetch(`/api/test-module/${token}`);
      if (!res.ok) {
        throw new Error("Failed to fetch module data");
      }
      return await res.json();
    },
  });
};

function UserModul() {
  const [userResponse, setUserResponse] = useState<responseType>();
  // const [modulResponse, setModulResponse] = useState<responseType>();
  const { confirm } = useModal();
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const token = localStorage.getItem("token");

  const { data: moduleResponse, isLoading: moduleLoading } = getModule(token);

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

  useEffect(() => {
    // fetch("/api/get-module/")
    //   .then((res) => res.json())
    //   .then((data) => {
    //     setModulResponse(data);
    //   })
    //   .catch((error) => console.error(`error fetching modules ${error}`));

    fetch(`/api/get-users/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setUserResponse(data);
      })
      .catch((error) => console.error(`error fetching modules ${error}`));
  }, []);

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

  useEffect(() => {
    if (progress.modul2Done) {
      confirm({
        intent: "finish",
        title: "All moduls finished",
        message: "Please click the button below.",
        confirmText: "Ok",
      }).then((result) => {
        if (result) {
          navigate("/");
        }
      });
    }
  }, [progress.modul2Done]);

  if (moduleLoading) return <h1>loading...</h1>;

  const moduleArr = moduleResponse.data.slice();
  const moduleFormatted = moduleArr.map((module: any) => ({
    label: module.title,
    icon: <LiaClipboardCheckSolid />,
  }));
  moduleFormatted.unshift({ label: "Register", icon: <LiaUserPlusSolid /> });
  moduleFormatted.push({ label: "Finish", icon: <LiaFlagCheckeredSolid /> });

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
              Selamat Datang, {userResponse?.data.name}!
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
        {moduleResponse?.data.map((modul: modulType) => (
          <div
            id={uuidv4()}
            className="card w-full sm:w-80 bg-base-100 rounded-xl shadow-sm"
          >
            <div className="card-body">
              <h2 className="card-title text-lg font-semibold">
                {modul.title}
              </h2>
              <p>{modul.description}</p>
            </div>
            <div className="w-full rounded-b-xl bg-base-100 flex items-center justify-end px-4 py-4">
              <button
                className="btn btn-outline btn-accent"
                onClick={() => navigate(`/user/modul-deskripsi/${modul.id}`)}
                disabled={
                  modul.id == 1
                    ? progress.modul1Done
                    : !progress.modul1Done || progress.modul2Done
                }
              >
                {modul.id == 1
                  ? progress.modul1Done
                    ? "selesai"
                    : "Lihat Detail"
                  : !progress.modul1Done
                    ? "Locked"
                    : progress.modul2Done
                      ? "selesai"
                      : "Lihat Detail"}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* MIDDLE */}

      <div className="w-full max-w-5xlh">
        <StepsProgress
          currentStep={progress.modul2Done ? 3 : progress.modul1Done ? 2 : 1}
          steps={moduleFormatted}
        />
      </div>
    </div>
  );
}

export default UserModul;
