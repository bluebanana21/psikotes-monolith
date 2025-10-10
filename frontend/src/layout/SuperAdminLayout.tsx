import Navbar from "../components/navbar";
import Sidebar from "../components/sidebar";
import { Outlet } from "react-router-dom";
import Breadcrums from "@/components/breadcrumbs";
import { useAlert } from "@/components/alert";
import React, { useState, useRef } from "react";
import { IoMail } from "react-icons/io5";

const SuperAdminLayout = () => {
  const [open, setOpen] = useState(true);

  const modalRef = useRef<HTMLDialogElement>(null);
  const openModal = () => {
    modalRef.current?.showModal();
  };

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const {showAlert} = useAlert();

  const handelSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3005/api/register", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email }),
      })

      if (response.ok) {
        showAlert(`Register berhasil dibuat kepada ${email}`, "success")
      } else {
        showAlert(`Fail bro ${response.status} ${response.statusText}`, "error")
      }

    } catch (error) {
      console.error(`User registration error: ${error}`);
      showAlert("Something went wrong please try again", "error");
    }
  };


  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <Sidebar open={open} setOpen={setOpen} />

      {/* Konten */}
      <div className={`flex flex-col flex-1 transition-all duration-300 `}>
        {/* Navbar */}
        <Navbar open={open} setOpen={setOpen} />

        {/* Main */}

        <main className="flex flex-col p-6 mt-16 bg-primary-slate text-base-content min-h-max">
          <Breadcrums/>
          <Outlet />
        </main>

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
            Invite user <button className="btn btn-lg btn-circle" onClick={openModal}><IoMail/></button>
          </div>
        </div>

        <dialog
          ref={modalRef}
          id="my_modal_1"
          className="modal modal-bottom sm:modal-middle z-44"
        >
          <div id="alert-portal" className="absolute top-0 left-0 w-full z-9999"/>
          <input type="checknox" id="my_modal_1" className="modal-toggle" />
          <div className="modal-box relative">
            
            <h3 className="font-bold text-lg">Register user</h3>
            <form method="dialog" className="space-y-4" onSubmit={handelSubmit}>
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

        
      </div>
    </div>
  );
};

export default SuperAdminLayout;
