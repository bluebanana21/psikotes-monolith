import React, { createContext, useContext, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type AlertType = "success" | "error" | "info" | "warning";

type AlertContextProps = {
  showAlert: (message: string, type?: AlertType) => void;
};

const AlertContext = createContext<AlertContextProps | undefined>(undefined);

export const AlertProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  const [alertType, setAlertType] = useState<AlertType>("success");

  const showAlert = (message: string, type: AlertType = "success") => {
    setAlertMessage(message);
    setAlertType(type);

    setTimeout(() => setAlertMessage(null), 3000);
  };

  return (
    <AlertContext.Provider value={{ showAlert }}>
      {children}
      {alertMessage && (
        <div
          role="alert"
          className={`fixed top-4 left-1/2 -translate-x-1/2 alert alert-${alertType} z-50 shadow-lg`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 shrink-0 stroke-current"
            fill="none"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
          <span>{alertMessage}</span>
          <div></div>
        </div>
      )}
    </AlertContext.Provider>
  );
};

export const useAlert = () => {
  const context = useContext(AlertContext);
  if (!context) throw new Error("UseAlert must be used within AlertProvider");
  return context;
};
