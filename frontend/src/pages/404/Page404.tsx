import { div } from "framer-motion/client";
import React from "react";
import myGif from "../../pic/gif/brain.gif";
import { FaArrowLeftLong } from "react-icons/fa6";

export default function Page404() {
  return (
    <div className="grid grid-cols-2 grid-rows-1 w-screen h-screen bg-blue-400">
      <div className="flex flex-col justify-center px-10 gap-10">
        <h1 className="text-8xl font-bold text-white">404</h1>
        <h2 className="text-6xl font-bold text-white">Page not found</h2>
        <span className="text-2xl max-w-full font-light text-white">
            Cannot found the page you looking for
        </span>
        <button className="btn btn-custom w-fit"> <FaArrowLeftLong/> kembali</button>
      </div>
      <div className="flex justify-center items-center bg-white w-1/2">
        <img src={myGif} alt="Animated Brain" className="" />
      </div>
    </div>
  );
}
