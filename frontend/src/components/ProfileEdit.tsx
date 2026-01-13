import type { responseType } from "@/interfaces/interfaces";
import { useAlert } from "./alert";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useModal } from "./Modal_alert";
import { useBreadcrumb } from "@/context/breadcrumbContext";

function ProfileEdit() {
  const [userResponse, setUserResponse] = useState<responseType>();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const [role, setRole] = useState("");
  const [education, setEducation] = useState("");
  const [gender, setGender] = useState("");

  const [placeOfBirth, setPlaceOfBirth] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");

  const { setBreadcrumbs } = useBreadcrumb();
  const { showAlert } = useAlert();
  const { confirm } = useModal();

  const navigate = useNavigate();
  const { userId } = useParams();
  const updateUserRef = useRef<any>(null);

  const [isLoading, setIsLoading] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    fetch(
      `http://localhost:3005/api/get-users/${localStorage.getItem("userId")}`
    )
      .then((res) => res.json())
      .then((data) => {
        setUserResponse(data);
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
      { label: "ProfileEdit", path: `/super-admin/profileEdit/${userId}` },
    ]);
    setRole(userData?.role);
    setEducation(userData?.education);
    setGender(userData?.jenisKelamin);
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
        <h1 className="text-xl font-semibold mb-6">Edit Profile</h1>

        <div className="flex bg-primary-slate justify-center">
          <div className="flex flex-col rounded-xl border w-5xl border-base-300 shadow-xl bg-base-100">
            <div className="p-6 border-b border-base-300 flex items-center gap-4">
              <div className="avatar">
                <div className="w-16 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
                  <img src="https://placehold.co/100x100" alt="profile" />
                </div>
              </div>

              <button className="btn btn-outline bg-indigo-500/70 hover:bg-indigo-500/50 shadow-lg  text-white rounded-xl p-2">
                Change Image
              </button>

              <div className="flex-1 space-y-2">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-wide opacity-60 mb-1">
                      First Name
                    </p>
                    <input
                      className="input input-bordered"
                      placeholder="First Name"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                    />
                  </div>

                  <div>
                    <p className="text-xs uppercase tracking-wide opacity-60 mb-1">
                      Last Name
                    </p>
                    <input
                      className="input input-bordered"
                      placeholder="Last Name"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <p className="text-xs uppercase tracking-wide opacity-60 mb-1">
                    Role
                  </p>
                  <select
                    className="select select-bordered"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    <option hidden>Role</option>
                    <option value="Admin">Admin</option>
                    <option value="User">User</option>
                  </select>
                </div>
              </div>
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

              {/* Pendidikan */}
              <div>
                <p className="text-xs uppercase tracking-wide opacity-60 mb-1">
                  Pendidikan
                </p>
                <select
                  className="select select-bordered w-full"
                  value={education}
                  onChange={(e) => setEducation(e.target.value)}
                >
                  <option hidden>Pendidikan</option>
                  <option value="SMA">SMA</option>
                  <option value="SMK">SMK</option>
                  <option value="S1">S1</option>
                  <option value="S2">S2</option>
                  <option value="S3">S3</option>
                </select>
              </div>

              {/* Jenis Kelamin */}
              <div>
                <p className="text-xs uppercase tracking-wide opacity-60 mb-1">
                  Jenis Kelamin
                </p>
                <select
                  className="select select-bordered w-full"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                >
                  <option hidden>Jenis Kelamin</option>
                  <option value="Laki-laki">Laki-laki</option>
                  <option value="Perempuan">Perempuan</option>
                </select>
              </div>

              {/* Tempat & Tanggal Lahir */}
              <div>
                <p className="text-xs uppercase tracking-wide opacity-60 mb-1">
                  Tempat & Tanggal Lahir
                </p>
                <div className="flex gap-2">
                  <input
                    className="input input-bordered w-1/2"
                    placeholder="Tempat Lahir"
                    value={placeOfBirth}
                    onChange={(e) => setPlaceOfBirth(e.target.value)}
                  />
                  <input
                    type="date"
                    className="input input-bordered w-1/2"
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                  />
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

            {/* ===== ACTION ===== */}
            <div className="p-6 border-t border-base-300 flex justify-end gap-3">
              <button className="btn btn-ghost" onClick={() => navigate(-1)}>
                Cancel
              </button>
              <button className="btn btn-custom" onClick={updateUserData}>
                Save Changes
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProfileEdit;
