import Navbar from "../components/navbar";
import Sidebar from "../components/sidebar";
import { Outlet } from "react-router-dom";
import { useState,useRef } from "react";


const SuperAdminLayout = () => {
  const [open, setOpen] = useState(true);

  const modalRef = useRef<HTMLDialogElement>(null);
const openModal = () => {
  modalRef.current?.showModal();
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
        <main className="flex-1 p-6 mt-16 bg-slate-50 h-84/100">
          <div className="breadcrumbs text-sm">
            <ul>
              <li>
                <a>Home</a>
              </li>
              <li>
                <a>Documents</a>
              </li>
              <li>Add Document</li>
            </ul>
          </div>
          <Outlet />
        </main>

        <div className="fab">
          {/* a focusable div with tabIndex is necessary to work on all browsers. role="button" is necessary for accessibility */}
          <div
            tabIndex={0}
            role="button"
            className="btn btn-lg btn-circle btn-info"
          >
            F
          </div>

          {/* close button should not be focusable so it can close the FAB when clicked. It's just a visual placeholder */}
          <div className="fab-close">
            Close <span className="btn btn-circle btn-lg btn-error">✕</span>
          </div>

          {/* buttons that show up when FAB is open */}
          <div>
            Label A <button className="btn btn-lg btn-circle" onClick={openModal}>A</button>
          </div>
          <div>
            Label B <button className="btn btn-lg btn-circle">B</button>
          </div>
          <div>
            Label C <button className="btn btn-lg btn-circle">C</button>
          </div>
        </div>

        <dialog 
        ref={modalRef}
        id="my_modal_5"
        className="modal modal-bottom sm:modal-middle"
        >
          <div className="modal-box">
            <h3 className="font-bold text-lg">Register user</h3>
            <form method="dialog" className="space-y-4">
              <input 
              type="text"
              placeholder="Name"
              className="input input-bordered w-full"
              />
              <input 
              type="text" 
              placeholder="Email"
              className="input input-bordered w-full"
              />

              <div className="modal-action">
                <button className="btn">Cancel</button>
                <button className="btn-primary" type="submit">
                  Register
                </button>
              </div>
            </form>

          </div>

        </dialog>

        {/* Footer */}
        <footer className="footer sm:footer-horizontal justify-center bg-slate-50 p-4">
          <aside className="flex grid-flow-col text-black">
            <p>Copyright © {new Date().getFullYear()} - All right reserved</p>
          </aside>
        </footer>
      </div>
    </div>
  );
};

export default SuperAdminLayout;
