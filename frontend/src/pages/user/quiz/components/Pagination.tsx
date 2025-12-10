import { AnimatePresence, motion, scale } from "framer-motion";
import React, { useRef } from "react";
import { FiCheck, FiCheckCircle, FiCircle } from "react-icons/fi";
import { LuCircleDot } from "react-icons/lu";

type PaginationProps = {
  totalQuestions: number;
  currentQuestion: number;
  completedQuestions: number[];
  onQuestionChange: (question: number) => void;
};

const Pagination: React.FC<PaginationProps> = ({
  totalQuestions,
  currentQuestion,
  completedQuestions = [],
  onQuestionChange,
}) => {

    const prevStatus = useRef<Record<number, string>>({});

  const getStatus = (num: number) => {
    if (num === currentQuestion) return "current";
    if (completedQuestions.includes(num)) return "answered";
    return "not";
  };

  const getClass = (status: string) => {
    switch (status) {
      case "answered":
        return "bg-green-200/70 font-medium text-green-800 shadow-sm";
      case "current":
        return "border border-blue-300 bg-white/90 font-medium text-blue-600 shadow-md backdrop-blur-[2px]";
      default:
        return "bg-gray-200/50 font-medium text-gray-500 shadow-sm";
    }
  };

  const getIcon = (status: string) => {
    switch (status) {
      case "answered":
        return <FiCheckCircle className="text-green-700" />;
      case "current":
        return <LuCircleDot className="text-blue-600" />;
      default:
        return <FiCircle className="text-gray-400" />;
    }
  };

  return (
    <div className="flex flex-col gap-[6px] w-full">
      {Array.from({ length: totalQuestions }, (_, i) => i + 1).map((num) => {
        const status = getStatus(num);
        const previous = prevStatus.current[num];
        prevStatus.current[num] = status

        //Rules
        const isCurrentToNot = previous === "current" && status === "not";
        const isNotToCurrent = previous === "not" && status === "current";
        const isCurrentToAnswered = previous === "current" && status === "answered";

        let anim = { scale: 1, opacity: 1}
        let initial : any = false
        let transition: any = { duration: 0.2, ease: "easeOut"}

        if (isCurrentToNot) {
          initial = false;
          transition = { duration: 0}
        } else if (isNotToCurrent) {
          initial = { scale: 0.8, opacity: 0}
          anim = { scale: 1, opacity: 1 };
        } else if (isCurrentToAnswered) {
          initial = { scale: 0.6, opacity: 0}
          anim = { scale: 0.6, opacity: 1 }
          transition = { duration: 0.25, ease: "easeOut"}
        } else {
          initial = { scale: 0.9, opacity: 0}
          anim = { scale: 1, opacity: 1}
        }

        return (

          
          <motion.button
            key={num}
            onClick={() => onQuestionChange(num)}
            className={`w-full flex items-center gap-2 px-4 py-2 rounded-md text-left transition-all duration-200 ${getClass(
              status)} hover:shadow-lg hover:-traslate-y-[2px]
              `}
            whileHover={{ scale: 1.02, y:-2 }}
            transition={{ type: "spring", stiffness: 20000, damping: 100}}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span 
                key={status}
                initial={initial} 
                animate={anim}
                exit={{ opacity: 0}} 
                transition={transition}
                className="inline-block"
                >
                
                {getIcon(status)} 
              </motion.span>
            </AnimatePresence>
            <span>Question {num}</span>
            
          </motion.button>
          
        );
      })}
    </div>
  );
};

export default Pagination;