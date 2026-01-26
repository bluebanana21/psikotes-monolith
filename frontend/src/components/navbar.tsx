import { motion } from "framer-motion";
import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import type { responseType } from "../interfaces/interfaces";
import { useAlert } from "../components/alert";
import { NavLink, useNavigate } from "react-router-dom";
import { IoIosArrowDown } from "react-icons/io";
import { CiLogout } from "react-icons/ci";
import { FaRegCircleUser } from "react-icons/fa6";
import { LuUserCog, LuUserRoundCog } from "react-icons/lu";
import { HiOutlineUserCircle } from "react-icons/hi2";

interface NavbarProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

const Navbar: React.FC<NavbarProps> = ({ open, setOpen }) => {
  const [dark, setDark] = useState(
    localStorage.getItem("theme") === "business",
  );

  const [userResponse, setUserResponse] = useState<responseType>();
  const { showAlert } = useAlert();
  const navigate = useNavigate();

  const wsRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    fetch(
      `http://localhost:3005/api/get-users/${localStorage.getItem("userId")}`,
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

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      dark ? "business" : "corporate",
    );
    localStorage.setItem("theme", dark ? "business" : "corporate");
  }, [dark]);

  useEffect(() => {
    const systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;

    if (!localStorage.getItem("theme")) {
      setDark(systemDark);
    }
  }, []);

  const handleLogout = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3005/api/logout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (response.ok) {
        await response.json();
        localStorage.clear();
        showAlert("successfully logged out", "success");
        setTimeout(() => navigate("/"), 2000);
      } else {
        showAlert(`unable to logout ${response}`, "error");
      }
    } catch (error) {
      console.error(`logout error: ${error}`);
      showAlert(`error ${error}`, "error");
    }
  };

  return (
    <motion.nav
      id="app-navbar"
      className="navbar fixed top-0 right-0 left-0 bg-base-100 text-base-content shadow-sm border-b border-base-200 z-50"
    >
      {/* Start */}
      <div className="navbar-start">
        <img
          src="https://persada.id/assets/img/logo_persada.png"
          alt="Logo"
          className="ml-16 w-30"
        />
      </div>

      {/* Center */}
      <div className="navbar-center">
        <a className="btn btn-ghost text-xl">daisyUI</a>
      </div>

      {/* End */}
      <div className="navbar-end">
        <label className="swap swap-rotate">
          {/* this hidden checkbox controls the state */}
          <input
            type="checkbox"
            className="theme-controller"
            checked={dark}
            onChange={() => setDark(!dark)}
          />

          {/* sun icon */}
          <svg
            className="swap-off h-5 w-5 fill-current"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z" />
          </svg>

          {/* moon icon */}
          <svg
            className="swap-on h-5 w-5 fill-current"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z" />
          </svg>
        </label>

        <div className="flex items-center bg-base-100 rounded-2xl gap-2 px-2">
          <div className="dropdown dropdown-end">
            <label
              tabIndex={0}
              className="btn btn-ghost rounded-4xl px-2 flex items-center gap-2"
            >
              <div className="avatar">
                <div className="w-8 rounded-full bg-neutral text-neutral-content flex items-centers justify-between">
                  <img src={`${userResponse?.data.profileImage}`} alt="" />
                  {/* <span className="text-sm font-bold">
                    {userResponse?.data?.name?.[0]}
                  </span> */}
                </div>
              </div>

              <div className="hidden sm:flex flex-col leading-tight">
                <span className="text-sm font-semibold">
                  {userResponse?.data?.name}
                </span>
                <span className="text-sm font-medium opacity-60">
                  {localStorage.getItem("role")?.replace("_", " ")}
                </span>
              </div>

              <div className="flex">
                <IoIosArrowDown className="w-2 h-2 lg:w-3 lg:h-3 xl:w-4 xl:h-4" />
              </div>
            </label>

            <ul
              tabIndex={0}
              className="dropdown-content z-60 menu p-2 shadow bg-base-100 border border-base-200 rounded-box w-52 mt-4"
            >
              <li>
                <NavLink
                  to={`/super-admin/profile/${userResponse?.data.id}`}
                  className=""
                >
                  <HiOutlineUserCircle className="w-4 h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6" />
                  Profile settings
                </NavLink>
              </li>

              <li>
                <button
                  onClick={handleLogout}
                  className="text-error font-medium"
                >
                  <CiLogout className="w-4 h-4 lg:w-5 lg:h-5 xl:w-6 xl:h-6" />
                  Logout
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
