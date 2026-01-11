import type { responseType } from "@/interfaces/interfaces";
import { useAlert } from "./alert";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useModal } from "./Modal_alert";

function Profile() {
  const [userResponse, setUserResponse] = useState<responseType>();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [education, setEducation] = useState("");
  const [gender, setGender] = useState("");
  const { showAlert } = useAlert();
  const navigate = useNavigate();
  const updateUserRef = useRef<any>(null);
  const { userId } = useParams();
  const { confirm } = useModal();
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
    setName(userData?.name);
    setEmail(userData?.email);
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
      <dialog
        ref={updateUserRef}
        id="AddUser_Modal"
        className="modal modal-bottom sm:modal-middle z-44"
      >
        <input type="checkbox" id="my_modal_1" className="modal-toggle" />
        <div className="modal-box relative">
          <h3 className="font-bold text-lg">Edit profile data</h3>
          <form
            method="dialog"
            className="space-y-4 p-4"
            onSubmit={updateUserData}
          >
            <input
              type="text"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input input-bordered w-full"
            />

            <input
              type="text"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input input-bordered w-full"
            />

            <select
              className="select appearance-none"
              onChange={(e) => setEducation(e.target.value)}
              value={education}
            >
              <option hidden={true}>Pendidikan</option>
              <option value="SMA">SMA</option>
              <option value="SMK">SMK</option>
              <option value="S1">S1</option>
              <option value="S2">S2</option>
              <option value="S3">S3</option>
              <option value="D4">D4</option>
            </select>

            <select
              className="select appearance-none"
              onChange={(e) => setGender(e.target.value)}
              value={gender}
            >
              <option hidden={true}>Jenis Kelamin</option>
              <option value="Laki-laki">Laki-laki</option>

              <option value="Perempuan">Perempuan</option>
            </select>

            <div className="modal-action">
              <button className="btn btn-custom" type="submit">
                Update data
              </button>
            </div>
          </form>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>

      <div className="p-6">
        <h1 className="text-xl font-semibold">Profile</h1>

        <div className="mt-4 rounded-xl border border-base-300 p-4">
          <p className="text-sm opacity-70">This is a dummy profile page.</p>

          <div className="mt-3 space-y-2">
            <div>
              <span className="font-medium">Name:</span> {userData.name}
            </div>
            <div>
              <span className="font-medium">Email:</span> {userData.email}
            </div>
            <div>
              <span className="font-medium">Role:</span> {userData.role}
            </div>
            <div>
              <span className="font-medium">Pendidikan:</span>{" "}
              {userData.education}
            </div>
            <div>
              <span className="font-medium">Jenis kelamin:</span>{" "}
              {userData.jenisKelamin}
            </div>
            <button
              className="btn btn-outline btn-sm btn-info"
              onClick={() => editData()}
            >
              Edit
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;
