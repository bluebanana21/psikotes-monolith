import Navbar from "../components/navbar";
import { Outlet, useLocation } from "react-router-dom";
import { useAlert } from "@/components/alert";
import React, { useState, useRef } from "react";
import StepsProgress from "@/components/stepproggress";
import { steps } from "framer-motion";
import Footer from "@/components/footer";

const UserLayout = () => {
  const [open, setOpen] = useState(true);
  const {showAlert} = useAlert();
  const location = useLocation();

  const getStepFromPath = () => {
    if (location.pathname.includes("register")) return 1;
    if (location.pathname.includes("modul1")) return 2;
    if (location.pathname.includes("modul2")) return 3;
    if (location.pathname.includes("finish")) return 4;
    return 0;
  };

  const currentStep = getStepFromPath();

  return (
    <div className="flex flex-col min-h-screen relative z-0">
      {/* Sidebar */}
     <Navbar open={open} setOpen={setOpen} />
        <main className="flex flex-col flex-1 p-6 mt-16 bg-primary-slate text-base-content min-h-screen">
            <Outlet/>
            {currentStep > 0 && <StepsProgress currentStep={currentStep}/>}
            
        </main>
        <Footer/>

    </div>
  );
};

export default UserLayout;
