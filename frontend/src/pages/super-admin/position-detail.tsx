import { div, label } from "framer-motion/client";
import type { responseType } from "@/interfaces/interfaces";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useBreadcrumb } from "@/context/breadcrumbContext";

const positionDetail = () => {
    const { setBreadcrumbs } = useBreadcrumb();
  const [positionResponse, setPositionResponse] = useState<responseType>();
  const { positionId } = useParams();

    useEffect(() => {
    setBreadcrumbs([
      { label:`Posision-detail/${positionId}` , path: "/super-admin/super-dashboard" }
    ]);

    
  }, [setBreadcrumbs]);
  
  useEffect(() => {
    console.log("bitches be crazy");
    fetch(`http://localhost:3005/api/get-position-detail/${positionId}`)
      .then((res) => res.json())
      .then((data) => {
        setPositionResponse(data);
      });
  }, [positionId]);

  
  if (!positionResponse) {
    return <div>Position not found</div>;
  }


  console.log(positionResponse);

  const ConditionStyle: Record< "DS" | "DI" | "TD", {bg: string; border: string; text: string }> ={
    DS: {
      bg: "bg-green-50",
      border: "border-green-200",
      text: "text-green-700",
    },
    DI: {
      bg: "bg-yellow-50",
      border: "border-yellow-200",
      text: "text-yellow-700",
    },
    TD: {
      bg: "bg-red-50",
      border: "border-red-200",
      text: "text-red-700",
    },
  }

  const positionData: any = { ...positionResponse?.data };

  const standards = [
    { key: "KU", value: positionData.KUStandard },
    { key: "DT", value: positionData.DTStandard },
    { key: "G", value: positionData.GStandard },
    { key: "L", value: positionData.LStandard },
    { key: "I", value: positionData.IStandard },
    { key: "T", value: positionData.TStandard },
    { key: "V", value: positionData.VStandard },
    { key: "S", value: positionData.SStandard },
    { key: "R", value: positionData.RStandard },
    { key: "D", value: positionData.DStandard },
    { key: "C", value: positionData.CStandard },
    { key: "E", value: positionData.EStandard },
    { key: "N", value: positionData.NStandard },
    { key: "A", value: positionData.AStandard },
    { key: "P", value: positionData.PStandard },
    { key: "X", value: positionData.XStandard },
    { key: "B", value: positionData.BStandard },
    { key: "O", value: positionData.OStandard },
    { key: "Z", value: positionData.ZStandard },
    { key: "K", value: positionData.KStandard },
    { key: "F", value: positionData.FStandard },
    { key: "W", value: positionData.WStandard },
  ];

  const conditions = [
    { label: "DS 1", value: positionData.DS1, type: "DS" },
    { label: "DS 2", value: positionData.DS2, type: "DS" },
    { label: "DI 1", value: positionData.DI1, type: "DI" },
    { label: "DI 2 ", value: positionData.DS2, type: "DI" },
    { label: "TD 1", value: positionData.TD1, type: "TD" },
    { label: "TD 2", value: positionData.TD2, type: "TD" },
  ];
  return (
    <div className="flex p-10 bg-primary-slate min-h-screen  justify-center">
      <div className="max-w-6xl bg-base-100 rounded-2xl shadow-xl p-10 gap-4">
        <h3 className="text-2xl font-semibold text-base-content text-center">
          Informasi Posisi {positionData.positionName}
        </h3>
        <p className="text-base-content">
          position desc: {positionData.positionDesc}
        </p>

        <div className="overflow-x-auto">
          <div className="prose border-1 border-red-700 bg-red-200/50 opacity-90 rounded-2xl max-w-none mt-5 p-2">
            <thead>
              <tr>
                {standards.map((item) => (
                  <th
                    key={item.key}
                    className="px-3 py-2 text-sm font-semibold text-base-content border-b "
                  >
                    {item.key} 
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="text-center">
                {standards.map((item) => (
                  <td
                    key={item.key}
                    className="px-3 py-2 "
                  >
                    {item.value}
                  </td>
                ))}
              </tr>
            </tbody>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-5 space-y-4">
          {conditions.map((item) => {
          const style = ConditionStyle[item.type];

            return(
            <div
              key={item.label}
              className={`border rounded-2xl p-4 ${style.bg} ${style.border} `}
            >
              <p className="text-sm font-semibold text-base-content">
                {item.label}
              </p>
              <p className="text-base-content break-words">
                {item.value}
              </p>
              </div>
          )
})}
        </div>
      </div>
    </div>
  );
};

export default positionDetail;
