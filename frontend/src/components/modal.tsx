import React, { useEffect, useRef, useState } from "react";
import { useAlert } from "./alert";
import { IoMail } from "react-icons/io5";
import { LiaUserPlusSolid } from "react-icons/lia";
import { use } from "framer-motion/client";

interface responseType {
  success: string;
  message: string;
  data: [];
}

interface positionType {
  id: number;
  positionName: string;
}

const Modal = () => {
  const InviteRef = useRef<HTMLDialogElement>(null);
  const AddUserRef = useRef<HTMLDialogElement>(null);
  const { showAlert } = useAlert();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [userPosition, setUserPosition] = useState<any | null>(null);
  const [position, setPosition] = useState<responseType>()

  const openInviteModal = () => InviteRef.current?.showModal();
  const openAddModal = () => AddUserRef.current?.showModal();

  const changeRole = (newRole: string): void => {
    setRole(newRole)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3005/api/register", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, role, position: userPosition }),
      });

      console.log(response)

      if (response.ok) {
        showAlert(
          `Register berhasil dibuat kepada ${email}`,
          "success",
          InviteRef.current!
        );
      } else {
        showAlert(
          `Fail bro ${response.status} ${response.statusText}`,
          "error",
          InviteRef.current!
        );
      }
    } catch (error) {
      console.error(`User registration error: ${error}`);
      showAlert("Something went wrong please try again", "error");
    }
  };

  useEffect(() => {
    fetch(`http://localhost:3005/api/get-positions`).then((res) => res.json()).then((data) => { setPosition(data) }).catch(error => console.error(`error fetching positions ${error}`))
  }, [])

  if (!position) return <div>Position not found</div>

  return (
    <div>
      <div className="fab">
        <div
          tabIndex={0}
          role="button"
          className="btn btn-lg btn-circle btn-info"
        >
          0
        </div>
        <div className="fab-close">
          Close <span className="btn btn-circle btn-lg btn-error">✕</span>
        </div>
        <div>
          Invite user{" "}
          <button className="btn btn-lg btn-circle" onClick={openInviteModal}>
            <IoMail />
          </button>
        </div>
        <div>
          Add New User{" "}
          <button className="btn btn-lg btn-circle" onClick={openAddModal}>
            <LiaUserPlusSolid />
          </button>
        </div>
      </div>

      <dialog
        ref={InviteRef}
        id="Invite_Modal"
        className="modal modal-bottom sm:modal-middle z-44"
      >
        <input type="checkbox" id="my_modal_1" className="modal-toggle" />
        <div className="modal-box relative">
          <h3 className="font-bold text-lg">Register user</h3>
          <form method="dialog" className="space-y-4 p-4" onSubmit={handleSubmit}>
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

            <div className="modal-action">
              <button className="btn-primary" type="submit">
                Register
              </button>
            </div>
          </form>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>

      <dialog
        ref={AddUserRef}
        id="AddUser_Modal"
        className="modal modal-bottom sm:modal-middle z-44"
      >
        <input type="checkbox" id="my_modal_1" className="modal-toggle" />
        <div className="modal-box relative">
          <h3 className="font-bold text-lg">Add new user</h3>
          <form method="dialog" className="space-y-4 p-4" onSubmit={handleSubmit}>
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
              defaultValue={"admin"}
              className="select appearance-none"
              onChange={(event) => changeRole(event.target.value)}
              value={role}
            >
              <option hidden={true}>Select Role</option>
              <option value="user">User</option>

              <option value="admin">Admin</option>
              <option value="super_admin">Super Admin</option>
            </select>
            <select
              defaultValue={"HR"}
              className="select appearance-none"
              onChange={(event) => setUserPosition(event.target.value)}
              value={userPosition}
            ><div>
                <option hidden={true}>Select Position</option>
                {position.data.map((position: positionType) => {
                  return (

                    <option key={position.id} value={position.id}>{position.positionName}</option>
                  )
                })}
              </div>
            </select>


            <div className="modal-action">
              <button className="btn-primary" type="submit">
                Register
              </button>
            </div>
          </form>
        </div >
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog >
    </div >
  );
};

export default Modal;
