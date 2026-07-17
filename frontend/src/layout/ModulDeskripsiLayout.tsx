import React from "react";

type ModulDeskripsiLayoutProp = {
  leftContent: React.ReactNode;
  rightContent: React.ReactNode;
};

const ModulDeskripsiLayout: React.FC<ModulDeskripsiLayoutProp> = ({
  leftContent,
  rightContent,
}) => {
  return (
    <div className="flex flex-col w-full md:flex-row gap-6 mt-6">
      <div className="flex-1 flex flex-col justify-between">{leftContent}</div>

      {rightContent && (
        <div className="flex flex-col gap-5 w-full md:w-1/3 ">
          {rightContent}
        </div>
      )}
    </div>
  );
};

export default ModulDeskripsiLayout;
