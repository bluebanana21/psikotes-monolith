  import React, { createContext, useContext, useState } from "react";
  import { createPortal } from "react-dom";
  import { motion, AnimatePresence } from "framer-motion";
  import { div } from "framer-motion/client";

  type AlertType = "success" | "error" | "info" | "warning";

  type AlertContextProps = {
    showAlert: (message: string, type?: AlertType, customTarget?: HTMLElement) => void;
  };

  const icons: Record<AlertType, JSX.Element> = {
    success: (
      <div className="alert alert-success">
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
          />
        </svg>
      </div>
    ),
    error: (
      <div className="alert alert-error">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </div>
    ),
    warning: (
      <div className="alert alert-warning">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M12 8v4m0 4h.01M21 12A9 9 0 113 12a9 9 0 0118 0z"
          />
        </svg>
      </div>
    ),
    info: (
      <div className="alert alert-info">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="h-6 w-6 shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M13 16h-1v-4h-1m1-4h.01M21 12A9 9 0 113 12a9 9 0 0118 0z"
          />
        </svg>
      </div>
    ),
  };

  const AlertContext = createContext<AlertContextProps | undefined>(undefined);

  export const AlertProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
  }) => {
    const [alertMessage, setAlertMessage] = useState<string | null>(null);
    const [alertType, setAlertType] = useState<AlertType>("success");
    const [customPortal, setCustomPortal] = useState<HTMLElement | null>(null)

    const showAlert = (message: string, type: AlertType = "success", customTarget?: HTMLElement) => {
      setAlertMessage(message);
      setAlertType(type);
      setCustomPortal(customTarget || null);
      setTimeout(() => setAlertMessage(null), 2000);
    };

    const portalTarget = customPortal || document.body;

    return (
      <AlertContext.Provider value={{ showAlert }}>
        {children}
        {createPortal(
          <AnimatePresence>
          {alertMessage && (
            <motion.div
              key={alertMessage}
              initial={{ opacity: 0, y: -50 }}
              animate={{ opacity: 1, y: 0}}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.2, ease: "easeOut"}}
              role="alert"
              className={`fixed top-4 left-1/2 -translate-x-1/2 alert alert-${alertType} z-[2147483647] pointer-events-none shadow-lg`}
            >
              {icons[alertType]}
              <span>{alertMessage}</span>            
            </motion.div>
        )}
        </AnimatePresence>,
        portalTarget
        )}
      </AlertContext.Provider>
    );
  };

  export const useAlert = () => {
    const context = useContext(AlertContext);
    if (!context) throw new Error("UseAlert must be used within AlertProvider");
    return context;
  };
