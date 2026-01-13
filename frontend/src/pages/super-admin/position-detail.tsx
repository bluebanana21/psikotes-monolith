import { div, label } from "framer-motion/client";
import type { responseType } from "@/interfaces/interfaces";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useBreadcrumb } from "@/context/breadcrumbContext";

const positionDetail = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const [positionResponse, setPositionResponse] = useState<responseType>();
  const { positionId, positionName } = useParams();

  useEffect(() => {
    setBreadcrumbs([
      { label: "Position Data", path: "/super-admin/super-position" },
      {
        label: `Posision-detail/${positionId}`,
        path: "/super-admin/super-dashboard",
      },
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

  const ConditionStyle: Record<
    "Disarankan" | "Dipertimbangkan" | "TidakDisarankan",
    { className: string }
  > = {
    Disarankan: {
      className: "card-ds",
    },
    Dipertimbangkan: {
      className: "card-di",
    },
    TidakDisarankan: {
      className: "card-td",
    },
  };

  const ConditionBadge: Record<
    "Disarankan" | "Dipertimbangkan" | "TidakDisarankan",
    string
  > = {
    Disarankan: "badge-success",
    Dipertimbangkan: "badge-warning",
    TidakDisarankan: "badge-error",
  };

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
    { label: "Disarankan 1", value: positionData.DS1, type: "Disarankan" },
    { label: "Disarankan 2", value: positionData.DS2, type: "Disarankan" },
    {
      label: "Dipertimbangkan 1",
      value: positionData.DI1,
      type: "Dipertimbangkan",
    },
    {
      label: "Dipertimbangkan 2",
      value: positionData.DS2,
      type: "Dipertimbangkan",
    },
    {
      label: "TidakDisarankan 1",
      value: positionData.TD1,
      type: "TidakDisarankan",
    },
    {
      label: "TidakDisarankan 2",
      value: positionData.TD2,
      type: "TidakDisarankan",
    },
  ];

  const convertReadable = (value: string) => {
    value = value
      .replaceAll(/&&/gi, "dan ").replaceAll("||", "atau ")
      .replaceAll(/userScores./gi, "nilai aspek ")
      .replaceAll(/kecerdasanUmum/gi, "kecerdasan umum ").replaceAll(/KUStandard/gi, "nilai standar kecerdasan umum ")
      .replaceAll(/dayaTangkap/gi, "daya tangkap ").replaceAll(/DTStandard/gi, "nilai standar daya tangkap ")
      .replaceAll(/unmetStandards/gi, "angka dibawah standar ")
      .replaceAll(/>=/gi, "lebih dari atau sama dengan ").replaceAll(/>/gi, "lebih dari ")
      .replaceAll(/<=/gi, "kurang dari atau sama dengan ").replaceAll(/</gi, "kurang dari ")
      .replaceAll(/==/gi, "sama dengan ")

    return value;
  }

  return (
    <div className="flex bg-primary-slate min-h-screen justify-center">
      <div className="flex flex-col max-w-5xl bg-base-100 rounded-2xl shadow-xl p-10 gap-4">
        <h3 className="text-2xl font-semibold text-base-content text-center">
          Informasi Posisi {positionData.positionName}
        </h3>
        <p className="text-base-content">{positionData.positionDesc}</p>

        <div className="mt-6">
          <h4 className="text-sm font-semibold text-base-content">
            Aspek Value
          </h4>
          <p className="text-xs text-base-content/60">
            Nilai standar setiap aspek penilaian posisi
          </p>
        </div>

        <div className="overflow-x-auto ">
          <div className="flex flex-col justify-between items-center prose border-1 border-info/60 bg-info/20 rounded-2xl max-w-none mt-5 p-2">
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
                  <td key={item.key} className="px-3 py-2 ">
                    {item.value}
                  </td>
                ))}
              </tr>
            </tbody>
          </div>
        </div>

        <div className="mt-6">
          <h4 className="text-sm font-semibold text-base-content">
            Kondisi
          </h4>
          <p className="text-xs text-base-content/60">
            Nilai standar kondisi yang telah dibuat
          </p>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-5 space-y-4">
          {conditions.map((item: any) => {
            const style = ConditionStyle[item.type];

            return (
              <div
                key={item.label}
                className={`rounded-2xl p-4 ${style.className} `}
              >
                <div className="flex items-center justify-between mb-1">
                  <p className="text-sm font-semibold text-base-content">
                    {item.label}
                  </p>
                  <span
                    className={`badge badge-outline text-xs ${ConditionBadge[item.type]
                      }`}
                  >
                    {item.type}
                  </span>
                </div>
                <p className="text-base-content break-words">{
                  convertReadable(item.value)
                }
                </p>
              </div>
            );
          })}
        </div>

        <div className="justify-end">
          <p className="text-xs text-base-content/60">
            Note: <br />
            KU = Kecerdasan umum <br />
            DT = Daya tangkap
          </p>
        </div >
      </div>

    </div>
  );
};

export default positionDetail;
