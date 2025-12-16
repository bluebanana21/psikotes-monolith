import { div, label } from "framer-motion/client";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useBreadcrumb } from "@/context/breadcrumbContext";

interface responseType {
  success: string;
  message: string;
  data: [positionType];
}

interface positionType {
  id: string;
  positionName: string;
  positionDesc: string;
  KUStandard: number;
  DTStandard: number;
  GStandard: number;
  LStandard: number;
  IStandard: number;
  TStandard: number;
  VStandard: number;
  SStandard: number;
  RStandard: number;
  DStandard: number;
  CStandard: number;
  EStandard: number;
  NStandard: number;
  AStandard: number;
  PStandard: number;
  XStandard: number;
  BStandard: number;
  OStandard: number;
  ZStandard: number;
  KStandard: number;
  FStandard: number;
  WStandard: number;
}

const positionDetail = () => {
  const [positionResponse, setPositionResponse] = useState<responseType>();
  const { positionId } = useParams();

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
    { label: "DS 1", value: positionData.DS1 },
    { label: "DS 2", value: positionData.DS2 },
    { label: "DI 1", value: positionData.DI1 },
    { label: "DI 1", value: positionData.DS2 },
    { label: "TD 1", value: positionData.TD1 },
    { label: "TD 1", value: positionData.TD2 },
  ];
  return (
    <div className="flex p-10 bg-primary-slate min-h-screen  justify-center">
      <div className="max-w-6xl bg-base-100 rounded-2xl shadow-xl p-10">
        <h3 className="text-2xl font-semibold text-base-content">
          position Name: {positionData.positionName}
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
                    className="px-3 py-2 text-sm font-semibold text-base-300 border-b "
                  >
                    {item.key} S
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

        <div className="mt-8 grid-cols-2 grid-rows-3 space-y-4">
          {conditions.map(conditions => (
            <div
              key={conditions.label}
              className="border rounded-2xl p-4 bg-base-200"
            >
              <p className="text-sm font-semibold text-base-content">
                {conditions.label}
              </p>
              <p className="text-base-content break-words">
                {conditions.value}
              </p>
              </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default positionDetail;
