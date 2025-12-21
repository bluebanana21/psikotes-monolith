import React, {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Lia500Px } from "react-icons/lia";

type ModalIntent = "danger" | "warning" | "info" | "success";

type ConfirmOptions = {
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  intent?: ModalIntent;
  icon?: React.ReactNode;
};

type ModalContextType = {
  confirm: (options: ConfirmOptions) => Promise<boolean>;
};

const intentConfig: Record<
  ModalIntent,
  {
    icon: React.ReactNode;
    button: string;
    ring: string;
  }
> = {
  danger: {
    icon: <Lia500Px />,
    button: "btn-error",
    ring: "ring-error/30",
  },
  warning: {
    icon: <Lia500Px />,
    button: "btn-error",
    ring: "ring-error/30",
  },
  info: {
    icon: <Lia500Px />,
    button: "btn-error",
    ring: "ring-error/30",
  },
  success: {
    icon: <Lia500Px />,
    button: "btn-error",
    ring: "ring-error/30",
  },
};

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<ConfirmOptions | null>(null);
  const [resolver, setResolver] = useState<((value: boolean) => void) | null>(
    null
  );

  const confirm = (options: ConfirmOptions): Promise<boolean> => {
    setOptions({
      title: options.title ?? "Confirmation",
      message: options.message,
      confirmText: options.confirmText ?? "Confirm",
      cancelText: options.cancelText ?? "Cancel",
      intent: options.intent ?? "info",
      icon: options.icon,
    });
    setOpen(true);

    return new Promise((resolve) => {
      setResolver(() => resolve);
    });
  };

  const handleConfirm = () => {
    resolver?.(true);
    cleanup();
  };

  const handleCancel = () => {
    resolver?.(false);
    cleanup();
  };

  const cleanup = () => {
    setOpen(false);
    setOptions(null);
    setResolver(null);
  };

  if (!options) {
    return (
      <ModalContext.Provider value={{ confirm }}>
        {children}
      </ModalContext.Provider>
    );
  }

  const intent = options?.intent ?? "info";
  const config = intentConfig[intent];

  return (
    <ModalContext.Provider value={{ confirm }}>
      {children}

      {createPortal(
        <AnimatePresence>
          {open && options && (
            <motion.dialog
              open
              className="modal modal-open"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <motion.div
                className="modal-box text-center"
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ duration: 0.15 }}
              >
                <div className="flex justify-center mb-3">
                  <div
                    className={`text-4xl rounded-full ring-8 ${config.ring}`}
                  >
                    {options.icon ?? config.icon}
                  </div>
                </div>

                <h3 className="font-bold text-lg">{options.title}</h3>

                <p className="py-4 text-sm opacity-80">{options.message}</p>

                <div className="modal-action">
                  <button className="btn btn-ghost min-w-[100px]" onClick={handleCancel}>
                    {options.cancelText}
                  </button>

                  <button className={`btn ${config.button} min-w-[120px]:`} onClick={handleConfirm}>
                    {options.confirmText}
                  </button>
                </div>
              </motion.div>

              <form
                method="dialog"
                className="modal-backdrop"
                onClick={handleCancel}
              >
                <button />
              </form>
            </motion.dialog>
          )}
        </AnimatePresence>,
        document.body
      )}
    </ModalContext.Provider>
  );
};

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) throw new Error("useModal must be used inside ModalProvider");
  return context;
};
