import Navbar from "../components/navbar";
import Sidebar from "../components/sidebar";
import { Outlet } from "react-router-dom";
import Breadcrums from "@/components/breadcrumbs";
import { useAlert } from "@/components/alert";
import Modal from "@/components/modal";
import React, { useState, useRef } from "react";
import { IoMail } from "react-icons/io5";

const SuperAdminLayout = () => {
  const [open, setOpen] = useState(true);
  const {showAlert} = useAlert();

  

  return (
    <div className="flex min-h-screen relative z-0">
      {/* Sidebar */}
      <Sidebar open={open} setOpen={setOpen} />

      {/* Konten */}
      <div className={`flex flex-col flex-1 transition-all duration-300 `}>
        
        {/* Navbar */}
        <Navbar open={open} setOpen={setOpen} />
        
        <Breadcrums/>
      

        
        {/* Main */}
        <main className="flex flex-col p-6 mt-16 bg-primary-slate text-base-content min-h-max">
          <Outlet />
        </main>
        <Modal/>
      </div>
    </div>
  );
};

export default SuperAdminLayout;
