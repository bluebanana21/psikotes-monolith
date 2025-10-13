import React, { useRef,useState } from "react";
import { useAlert } from "./alert";
import { IoMail } from "react-icons/io5";


const Modal = () =>{

    const modalRef = useRef<HTMLDialogElement>(null);
    const { showAlert } = useAlert();
    
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const openModal = () => {
        modalRef.current?.showModal();
    };
    
    const handleSubmit = async (e: React.FormEvent) => {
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
            Invite user <button className="btn btn-lg btn-circle" onClick={openModal}><IoMail/></button>
          </div>
        </div>

            <dialog
          ref={modalRef}
          id="my_modal_1"
          className="modal modal-bottom sm:modal-middle z-44"
        >
          <div id="alert-portal" className="absolute top-0 left-0 w-full z-9999"/>
          <input type="checkbox" id="my_modal_1" className="modal-toggle" />
          <div className="modal-box relative">
            
            <h3 className="font-bold text-lg">Register user</h3>
            <form method="dialog" className="space-y-4" onSubmit={handleSubmit}>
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
        

        

    )
} 

export default Modal;