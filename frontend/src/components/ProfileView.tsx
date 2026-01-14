import type { responseType } from "@/interfaces/interfaces";
import { useAlert } from "./alert";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useModal } from "./Modal_alert";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { url } from "inspector";
import { div } from "framer-motion/client";

function Profile() {
  const [userResponse, setUserResponse] = useState<responseType>();
  const [name, setName] = useState("");
  const { setBreadcrumbs } = useBreadcrumb();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [education, setEducation] = useState("");
  const [gender, setGender] = useState("");
  const [avatar, setAvatar] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);
  const { showAlert } = useAlert();
  const navigate = useNavigate();
  const updateUserRef = useRef<any>(null);
  const avatarModalRef = useRef<HTMLDialogElement | null>(null);
  const { userId } = useParams();
  const { confirm } = useModal();
  const [isLoading, setIsLoading] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);

  const AVATAR_LIST = [
    "https://placehold.co/100x100?text=A",
    "https://placehold.co/100x100?text=B",
    "https://placehold.co/100x100?text=C",
    "https://placehold.co/100x100?text=D",
    "https://placehold.co/100x100?text=E",
    "https://placehold.co/100x100?text=F",    
  ]

  const [avatarList] = useState<string[]>(AVATAR_LIST);

  useEffect(() => {
    fetch(
      `http://localhost:3005/api/get-users/${localStorage.getItem("userId")}`
    )
      .then((res) => res.json())
      .then((data) => {
        setUserResponse(data);

        if (data?.data?.avatar) {
          setAvatar(data.data.avatar);
        }
      })
      .catch((error) => console.error(`error fetching data: `, error));

    const ws = new WebSocket("ws://localhost:3005");
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("Websocket connecto to user table");
      ws.send(JSON.stringify({ type: "GET_INITIAL_DATA" }));
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        switch (data.type) {
          case "USERS_UPDATED":
            console.log("useers updated");
            setUserResponse(data.payload);
            break;
          case "INITIAL_DATA":
            setUserResponse(data.payload);
            break;
          default:
            break;
        }
      } catch (error) {}
    };
  }, []);

  const userData = userResponse?.data;

  useEffect(() => {
    setBreadcrumbs([
      { label: "Dashboard", path: "/super-admin/super-dashboard" },
      { label: "Profile", path: `/super-admin/profile/${userId}` },
    ]);
    setName(userData?.name);
    setEmail(userData?.email);
    setRole(userData?.role);
    setEducation(userData?.education);
    setGender(userData?.jenisKelamin);

    if (userData?.avatar) {
      setAvatar(userData.avatar);
    }
  }, [userData]);

  console.log("Test for profile");

  const editData = () => {
    if (updateUserRef.current) {
      updateUserRef.current.close();
      setTimeout(() => updateUserRef.current?.showModal(), 0);
    }
  };

  const updateUserData = async () => {
    const ok = await confirm({
      intent: "info",
      title: "Update profile data",
      message:
        "Your profile data will be updated. Updating means you will have to verify your account through your email again.",
      confirmText: "Confirm",
      cancelText: "Cancel",
    });

    if (!ok) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(
        `http://localhost:3005/api/update-user/${userId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name,
            email: email,
            education: education,
            jenisKelamin: gender,
            role: role,
          }),
        }
      );

      if (response.ok) {
        showAlert("User profile updated successfully", "success");
        updateUserRef?.current?.close();
      } else {
        showAlert("Failed to update profile", "error");
      }
    } catch (error) {
      console.error(`Updated error: ${error}`);
      showAlert("Failed to update profile", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const openAvatarModal = () => {
    setSelectedAvatar(avatar);
    avatarModalRef.current?.showModal();
  };

  const handleSelectedAcatar = (url: string) => {
    setSelectedAvatar(url);
  }

  const applyAvatar = async () => {
    avatarModalRef.current?.close();

    setAvatar(selectedAvatar);

        // TODO: jika perlu simpan ke server, panggil API di sini

    showAlert("Avatar updated", "success")
  }
  if (!userData) {
    return (
      <div className="">
        <p>No Data found</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center">
        <span className="loading loading-dots loading-xl"></span>
      </div>
    );
  }

  console.log(
    `UserId from params: ${userId} \nUserId from token:${Number(localStorage.getItem("userId"))}`
  );

  if (Number(userId) != Number(localStorage.getItem("userId"))) {
    throw new Error("Not authorized");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>): void {
    throw new Error("Function not implemented.");
  }

  return (
    <>
      <div className="p-6">
        <h1 className="text-xl font-semibold mb-6">Profile</h1>

        <div className="flex bg-primary-slate justify-center">
          <div className="flex flex-col rounded-xl border w-5xl border-base-300 shadow-xl bg-base-100">
            <div className="p-6 border-b border-base-300 flex items-center gap-4">

              <div className="flex items-center gap-4">
                <div className="avatar">
                  <div className="w-16 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                    <img src={avatar ?? "https://placehold.co/100x100"} alt="profile" />
                  </div>
                </div>

                <div className="flex flex-col">
                  <button
                    className="btn btn-xs btn-custom"
                    onClick={openAvatarModal}
                  >
                      Change avatar
                  </button>
                </div>
              </div>

              <div className="flex-1">
                <p className="text-lg font-semibold">{userData.name}</p>
                <p className="text-sm opacity-60">{userData.role}</p>
              </div>

              <button
                className="btn bg-blue-300/60 text-base-100 btn-sm"
                onClick={() => navigate(`/super-admin/profileEdit/${userId}`)}
              >
                Edit Profile
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  x="0px"
                  y="0px"
                  width="20"
                  height="20"
                  viewBox="0 0 64 64"
                >
                  <path
                    fill="orange"
                    d="M19.174,52.915l-7.524,1.672c-1.629,0.362-3.083-1.091-2.721-2.721l1.672-7.524 c0.248-1.114,0.808-2.134,0.614-1.941l30.17-30.17c2.172-2.172,4.071-2.172,5.243-1l5.657,5.657c1.172,1.172,1.172,3.071-1,5.243 l-30.17,30.17C21.309,52.107,20.288,52.668,19.174,52.915z"
                  ></path>
                  <ellipse
                    cx="32"
                    cy="61"
                    opacity=".3"
                    rx="19"
                    ry="3"
                  ></ellipse>
                  <path
                    fill="#fd3c4f"
                    d="M48.965,24.451l3.32-3.32c1.172-1.172,1.172-3.071,0-4.243l-5.657-5.657	c-1.172-1.172-3.071-1.172-4.243,0l-3.32,3.32L48.965,24.451z"
                  ></path>
                  <path
                    fill="#a7b3c7"
                    d="M49.577,26.129l-2.414,2.414c-1.172,1.172-3.071,1.172-4.243,0l-7.998-7.998	c-1.172-1.172-1.172-3.071,0-4.243l2.414-2.414c1.172-1.172,3.071-1.172,4.243,0l7.998,7.998	C50.749,23.058,50.749,24.958,49.577,26.129z"
                  ></path>
                  <path
                    fill="#ffce29"
                    d="M20.959,52.189l-9.874-9.185c-0.209,0.425-0.38,0.871-0.483,1.338l-1.672,7.524	c-0.362,1.629,1.091,3.083,2.721,2.721l7.524-1.672C19.809,52.774,20.407,52.521,20.959,52.189z"
                  ></path>
                  <path
                    fill="#9c34c2"
                    d="M9.589,48.898l-0.66,2.968c-0.362,1.629,1.091,3.083,2.721,2.721l2.968-0.66L9.589,48.898z"
                  ></path>
                  <path
                    d="M52.286,16.888l-0.691-0.691c-1.04,0.145-2.045,0.599-2.845,1.399l-30.17,30.17 c-0.084,0.083-0.199,0.156-0.336,0.212h0.001c-0.025,0.01-0.05,0.021-0.074,0.03c-0.027,0.01-0.054,0.02-0.081,0.026l-4.407,0.979 c-2.423,0.538-4.026,2.753-3.892,5.154c0.505,0.383,1.161,0.575,1.86,0.419l7.525-1.672c1.114-0.248,2.134-0.808,2.941-1.614 l22.029-22.029c1.032,0.323,2.2,0.09,3.018-0.728l2.414-2.414c0.818-0.818,1.051-1.986,0.728-3.018l1.981-1.981 C53.457,19.959,53.457,18.059,52.286,16.888z"
                    opacity=".15"
                  ></path>
                  <path
                    fill="#fff"
                    d="M19.273,34.344c0.976,0.977,2.256,1.465,3.535,1.465c1.279,0,2.56-0.488,3.535-1.465 l19.578-19.579c0.799-0.799,1.253-1.804,1.397-2.843l-0.691-0.691c-1.172-1.172-3.071-1.172-4.243,0l-1.953,1.953 c-1.05-0.361-2.259-0.134-3.097,0.704l-2.414,2.414c-0.838,0.838-1.066,2.046-0.704,3.097L19.273,34.344 C19.273,34.344,19.273,34.344,19.273,34.344z"
                    opacity=".3"
                  ></path>
                  <line
                    x1="41.079"
                    x2="38.534"
                    y1="17.461"
                    y2="20.006"
                    fill="none"
                    stroke="#fff"
                    stroke-linecap="round"
                    stroke-miterlimit="10"
                    stroke-width="3"
                  ></line>
                </svg>
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <p className="text-xs uppercase tracking-wide opacity-60 mb-1">
                  Email
                </p>
                <div className="rounded-2xl border border-base-200 px-4 py-2 bg-base-100">
                  <p className="font-medium">{userData.email}</p>
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wide opacity-60 mb-1">
                  Pendidikan
                </p>
                <div className="rounded-2xl border border-base-200 px-4 py-2 bg-base-100">
                  <p className="font-medium">{userData.education}</p>
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wide opacity-60 mb-1">
                  Jenis Kelamin
                </p>
                <div className="rounded-2xl border border-base-200 px-4 py-2 bg-base-100">
                  <p className="font-medium">{userData.jenisKelamin}</p>
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wide opacity-60 mb-1">
                  Tempat Tanggal lahir
                </p>
                <div className="rounded-2xl border border-base-200 px-4 py-2 bg-base-100">
                  <p className="font-medium">
                    {[
                      userData.PoB,
                      " - ",
                      new Date(userData.DoB).toLocaleDateString("CA-en"),
                    ]}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-wide opacity-60 mb-1">
                  Status Akun
                </p>
                <span className="badge badge-success badge-outline">
                  Active
                </span>
              </div>
            </div>

            <div className="p-6 border-t border-base-300 grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs uppercase tracking-wide opacity-60 mb-1">
                  Password
                </p>
                <div className="rounded-2xl border border-base-200 px-4 py-2 bg-base-100">
                  <p className="font-medium">************</p>
                </div>
              </div>
              <div className="items-center justify-center">
                <p className="text-xs uppercase tracking-wide opacity-0 mb-2 font-base-content">
                  s
                </p>
                <button
                  className="btn btn-custom rounded-lg btn-sm w-1/4"
                  onClick={editData}
                >
                  Ubah Password
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <dialog ref={avatarModalRef} className="modal modal-bottom sm:modal-middle z-50">
        <div className="modal-box w-11/12 max-w-md">
        <div className="flex items-center justify-between px-2 py-2 border-b md-4">
          <h3 className="font-bold text-lg">Select an Image</h3>
          <button className="btn btn-ghost btn-sm" onClick={() => avatarModalRef.current?.close()}>
            ✕
          </button>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-3">
              {avatarList.map((url) => {
                const isSelected = selectedAvatar === url;
                return (
                  <button
                    key={url}
                    type="button"
                    onClick={() => handleSelectedAcatar(url)}
                    className={`rounded-full p-0 border-2 ${isSelected ? "ring ring-primary ring-offset-base-100" : "border-transparent"}`}
                  >
                    <div className="avatar">
                      <div className="w-20 h-20 rounded-full overflow-hidden">
                        <img src={url} alt="avatar option" />
                      </div>
                    </div>
                  </button>
                )
              })}
          </div>

          <div>
            <p className="text-sm opacity-70 mb-2">Recent Avatars</p>
            <div className="flex gap-3">
              {avatarList.slice(0, 6).map((url) => (
                <div key={`r-${url}`} className="avatar">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <img src={url} alt="recent" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-action mt-6 justify-between">
          <button className="link" onClick={""}>
            Reset
          </button>

          <div className="flex gap-2">
            <button className="btn btn-ghost" onClick={() => avatarModalRef.current?.close()}>
              Cancel
            </button>
            <button 
              className="btn-primary"
              onClick={applyAvatar}
              disabled={!selectedAvatar}
            >
              Apply
            </button>
          </div>
        </div>
        </div>
      </dialog>
    </>
  );
}

export default Profile;
