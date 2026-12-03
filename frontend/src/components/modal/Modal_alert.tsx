import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { PiSealWarning } from "react-icons/pi";
import {
  IoIosInformationCircleOutline,
  IoMdCheckmarkCircleOutline,
} from "react-icons/io";
import { IoWarningOutline } from "react-icons/io5";
import checkGif from "../../pic/gif/check.gif";
import prosesGif from "../../pic/gif/process.gif";
import editGif from "../../pic/gif/pencil.gif";
import infoGif from "../../pic/gif/info.gif";
import deleteGif from "../../pic/gif/bin-file.gif";
import warningGif from "../../pic/gif/alert.gif";

type ModalIntent =
  | "danger"
  | "warning"
  | "info"
  | "success"
  | "finish"
  | "delete"
  | "edit";

type ConfirmOptions = {
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string | null;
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
    ring?: string;
  }
> = {
  danger: {
    icon: <IoWarningOutline className="text-red-500" />,
    button: "btn-error",
  },
  warning: {
    icon: <PiSealWarning className="text-yellow-500" />,
    button: "btn-warning",
  },
  info: {
    icon: <IoIosInformationCircleOutline className="text-primary" />,
    button: "btn-primary",
  },
  success: {
    icon: <IoMdCheckmarkCircleOutline className="text-success" />,
    button: "btn-success",
  },
  finish: {
    icon: <IoMdCheckmarkCircleOutline />,
    button: "btn-custom",
  },
  delete: {
    icon: <IoMdCheckmarkCircleOutline />,
    button: "btn-error",
  },
  edit: {
    icon: <IoMdCheckmarkCircleOutline />,
    button: "btn-warning",
  },
};

const intentGifMap: Record<
  ModalIntent,
  {
    type: "static" | "step";
    process?: string;
    done?: string;
    static?: string;
  }
> = {
  danger: {
    type: "static",
    static: warningGif,
  },
  warning: {
    type: "static",
    static: warningGif,
  },
  info: {
    type: "static",
    static: infoGif,
  },
  success: {
    type: "static",
    static: checkGif,
  },
  finish: {
    type: "step",
    process: prosesGif,
    done: checkGif,
  },
  delete: {
    type: "static",
    static: deleteGif,
  },
  edit: {
    type: "static",
    static: editGif,
  },
};

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export const ModalProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [open, setOpen] = useState(false);
  const [options, setOptions] = useState<ConfirmOptions | null>(null);
  const [finishStep, setFinishStep] = useState<"process" | "done">("process");
  const [resolver, setResolver] = useState<((value: boolean) => void) | null>(
    null,
  );

  useEffect(() => {
    if (!open || !options) return;

    const gifConfig = intentGifMap[options.intent ?? "info"];

    if (gifConfig?.type === "step") {
      setFinishStep("process");

      const timer = setTimeout(() => {
        setFinishStep("done");
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [open, options]);

  const confirm = (options: ConfirmOptions): Promise<boolean> => {
    setOptions({
      title: options.title ?? "Confirmation",
      message: options.message,
      confirmText: options.confirmText ?? "Confirm",
      cancelText: options.cancelText,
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
  const gifConfig = intentGifMap[intent];
  const uiConfig = intentConfig[intent];
  const isStepIntent = gifConfig?.type === "step";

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
                  <div className={`rounded-full ring-0 `}>
                    {gifConfig?.type === "step" ? (
                      <img
                        src={
                          finishStep === "process"
                            ? gifConfig.process!
                            : gifConfig.done!
                        }
                        alt={`${intent}-gif`}
                        className="w-20 h-20 mx-auto"
                      />
                    ) : gifConfig?.static ? (
                      <img
                        src={gifConfig.static}
                        alt={`${intent}-gif`}
                        className="w-20 h20 mx-auto"
                      />
                    ) : (
                      (options.icon ?? uiConfig.icon)
                    )}
                  </div>
                </div>

                <h3 className="font-bold text-lg">{options.title}</h3>

                <p className="py-4 text-sm opacity-80">{options.message}</p>

                <div className="modal-action justify-center">
                  {options.cancelText ? (
                    <button
                      className="btn btn-outline rounded-xl min-w-50"
                      onClick={handleCancel}
                    >
                      {options.cancelText}
                    </button>
                  ) : null}

                  <button
                    className={`btn ${uiConfig.button} rounded-xl min-w-50`}
                    onClick={handleConfirm}
                    disabled={isStepIntent && finishStep === "process"}
                  >
                    {isStepIntent && finishStep === "process"
                      ? "processing..."
                      : options.confirmText}
                  </button>
                </div>
              </motion.div>

              {/* <form
                method="dialog"
                className="modal-backdrop"
                onClick={handleCancel}
              >
                <button />
              </form> */}
            </motion.dialog>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </ModalContext.Provider>
  );
};

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) throw new Error("useModal must be used inside ModalProvider");
  return context;
};
