import TableData from "@/components/tables";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { useEffect, useRef, useState } from "react";
import { useAlert } from "../../components/alert";
import KostickStandardInput from "../../components/Kostick-standard-input";
import ConditionInput from "../../components/conditionInput";
import * as XLSX from "xlsx";
import type { positionType, responseType } from "@/interfaces/interfaces";
import { useModal } from "@/components/Modal_alert";

const initialAspect = [
  { aspect: "GS", Standard: 0 },
  { aspect: "LS", Standard: 0 },
  { aspect: "IS", Standard: 0 },
  { aspect: "TS", Standard: 0 },
  { aspect: "VS", Standard: 0 },
  { aspect: "SS", Standard: 0 },
  { aspect: "RS", Standard: 0 },
  { aspect: "DS", Standard: 0 },
  { aspect: "CS", Standard: 0 },
  { aspect: "ES", Standard: 0 },
  { aspect: "NS", Standard: 0 },
  { aspect: "AS", Standard: 0 },
  { aspect: "PS", Standard: 0 },
  { aspect: "XS", Standard: 0 },
  { aspect: "BS", Standard: 0 },
  { aspect: "OS", Standard: 0 },
  { aspect: "ZS", Standard: 0 },
  { aspect: "KS", Standard: 0 },
  { aspect: "FS", Standard: 0 },
  { aspect: "WS", Standard: 0 },
];

const conditionsConfig = [
  { key: "firstCond", title: "Kondisi 1", type: "Disarankan" as const },
  { key: "secondCond", title: "Kondisi 2", type: "Disarankan" as const },
  { key: "thirdCond", title: "Kondisi 3", type: "Dipertimbangkan" as const },
  { key: "fourthCond", title: "Kondisi 4", type: "Dipertimbangkan" as const },
  { key: "fifthCond", title: "Kondisi 5", type: "Tidak disarankan" as const },
  { key: "sixthCond", title: "Kondisi 6", type: "Tidak disarankan" as const },
];

const initConditions = conditionsConfig.reduce((acc, config) => {
  acc[config.key] = {
    aspekValues: "",
    operator: "",
    value: "",
    media: "",
    aspekValues2: "",
    operator2: "",
    value2: "",
  };
  return acc;
}, {} as any);

const superPosition = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const { showAlert } = useAlert();
  const { confirm } = useModal();

  const [positionResponse, setPositionResponse] = useState<responseType>();
  const [positionName, setPositionName] = useState("");
  const [positionDesc, setPositionDesc] = useState("");
  const [positionRole, setPositionRole] = useState("");
  const [selectedPosition, setSelectedPosition] = useState(0);
  const [kecerdasanUmum, setKecerdasanUmum] = useState(0);
  const [dayaTangkap, setDayaTangkap] = useState(0);
  const [aspectStandard, setAspectStandard] = useState(initialAspect);
  const [searchQuery, setSearchQuery] = useState("");
  const [conditions, setConditions] = useState(initConditions);

  const updatePositionRef = useRef<any>(null);
  const wsRef = useRef<WebSocket | null>(null);

  const combineConditionParts = (condition: any) => {
    if (condition.media !== "") {
      return [
        condition.aspekValues,
        condition.operator,
        condition.value,
        condition.media,
        condition.aspekValues2,
        condition.operator2,
        condition.value2,
      ]
        .filter((part) => part !== "")
        .join("");
    }

    return [condition.aspekValues, condition.operator, condition.value]
      .filter((part) => part !== "")
      .join("");
  };

  const updateAspectStandard = (index: number, value: number) => {
    setAspectStandard((prev) => {
      const newArr = [...prev];
      newArr[index] = { ...newArr[index], Standard: value };
      return newArr;
    });
  };

  const handleOnChange = (
    text: string,
    conditionName: string,
    partName: string
  ) => {
    setConditions((prev) => ({
      ...prev,
      [conditionName]: {
        ...prev[conditionName],
        [partName]: text,
      },
    }));
  };

  const handleDelete = async (positionId: number) => {
    const ok = await confirm({
      intent: "danger",
      title: "Delete Position",
      message:
        "This position will be permanently deleted. This action cannot be undone.",
      confirmText: "Delete position",
      cancelText: "Cancel",
    });

    if (!ok) return;

    try {
      const response = await fetch(
        `http://localhost:3005/api/delete-position/${positionId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (response.ok) {
        showAlert("Position deleted successfully", "success");
      } else {
        showAlert("Failed to delete position", "error");
      }
    } catch (error) {
      console.error(`Delete error: ${error}`);
      showAlert("Something went wrong", "error");
    }
  };

  const editData = (positionId: number, position: positionType) => {
    setPositionName(position.positionName);
    setPositionRole(position.positionDesc);
    setPositionDesc(position.positionDesc);
    setKecerdasanUmum(position.KUStandard);
    setDayaTangkap(position.DTStandard);

    const updatedAspects = initialAspect.map((aspect) => {
      const aspectKey = aspect.aspect.replace("S", "") + "Standard";
      return {
        aspect: aspect.aspect,
        Standard: (position[aspectKey as keyof positionType] as number) || 0,
      };
    });

    setAspectStandard(updatedAspects);
    setSelectedPosition(positionId);
    updatePositionRef.current?.showModal();
  };

  const handleUpdate = async (userId: number) => {
    try {
      const aspectsData: any = {};
      aspectStandard.forEach((aspect) => {
        aspectsData[aspect.aspect] = aspect.Standard;
      });

      const response = await fetch(
        `http://localhost:3005/api/update-position/${userId}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            position: positionName,
            role: positionRole,
            desc: positionDesc,
            KU: kecerdasanUmum,
            DT: dayaTangkap,
            ...aspectsData,
            DS1: combineConditionParts(conditions.firstCond),
            DS2: combineConditionParts(conditions.secondCond),
            DI1: combineConditionParts(conditions.thirdCond),
            DI2: combineConditionParts(conditions.fourthCond),
            TD1: combineConditionParts(conditions.fifthCond),
            TD2: combineConditionParts(conditions.sixthCond),
          }),
        }
      );

      if (response.ok) {
        showAlert("Position updated successfully", "success");
        updatePositionRef.current?.close();
      } else {
        showAlert("Failed to update position", "error");
      }
    } catch (error) {
      console.error(`Update error: ${error}`);
      showAlert("Something went wrong", "error");
    }
  };

  const handleExport = () => {
    const exportData = positionResponse?.data?.map(
      (position: positionType) => ({
        id: position.id,
        positionName: position.positionName,
        norma_Kecerdasan_Umum: position.KUStandard,
        norma_daya_tangkap: position.DTStandard,
        norma_G: position.GStandard,
        norma_L: position.LStandard,
        norma_I: position.IStandard,
        norma_T: position.TStandard,
        norma_V: position.VStandard,
        norma_S: position.SStandard,
        norma_R: position.RStandard,
        norma_D: position.DStandard,
        norma_C: position.CStandard,
        norma_E: position.EStandard,
        norma_N: position.NStandard,
        norma_A: position.AStandard,
        norma_P: position.PStandard,
        norma_X: position.XStandard,
        norma_B: position.BStandard,
        norma_O: position.OStandard,
        norma_Z: position.ZStandard,
        norma_K: position.KStandard,
        norma_F: position.FStandard,
        norma_W: position.WStandard,
      })
    );

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(exportData || []);
    XLSX.utils.book_append_sheet(wb, ws, "Positions");
    XLSX.writeFile(wb, "positions-export.xlsx");
  };

  useEffect(() => {
    setBreadcrumbs([
      {
        label: "Position Data",
        path: "/super-admin/super-position",
      },
    ]);

    fetch("http://localhost:3005/api/get-positions/")
      .then((res) => res.json())
      .then((data) => setPositionResponse(data))
      .catch((error) => console.error(`Error fetching positions: ${error}`));

    const ws = new WebSocket("ws://localhost:3005");
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("WebSocket Connected");
      ws.send(JSON.stringify({ type: "GET_INITIAL_DATA" }));
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        if (data.type === "POSITIONS_UPDATED" || data.type === "INITIAL_DATA") {
          setPositionResponse(
            data.type === "INITIAL_DATA" ? data.payload.positions : data.payload
          );
        }
      } catch (error) {
        console.error("Error parsing WebSocket message:", error);
      }
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    return () => {
      ws.close();
    };
  }, [setBreadcrumbs]);

  const filteredPositionData = positionResponse?.data?.filter(
    (position: positionType) => {
      if (!searchQuery) return true;

      const query = searchQuery.toLowerCase();
      return (
        position.id?.toString().includes(query) ||
        position.positionName?.toLowerCase().includes(query)
      );
    }
  );

  if (!positionResponse) {
    return <div>Loading positions...</div>;
  }

  return (
    <div>
      <dialog
        ref={updatePositionRef}
        id="Invite_Modal"
        className="modal modal-bottom sm:modal-middle z-44"
      >
        <div className="modal-box relative">
          <form
            method="dialog"
            className="space-y-4 p-4"
            onSubmit={() => handleUpdate(selectedPosition)}
          >
            <div className="flex flex-col items-center">
              <div className="flex gap-5">
                <div className="flex flex-col w-full">
                  <h3>Jabatan name:</h3>
                  <input
                    type="text"
                    placeholder="Name"
                    value={positionName}
                    onChange={(e) => setPositionName(e.target.value)}
                    className="input input-bordered w-full"
                  />
                </div>
                <div className="flex flex-col w-full">
                  <h3>Jenis jabatan:</h3>
                  <select
                    onChange={(event) => setPositionRole(event.target.value)}
                    value={positionRole || "Staff"} // Add fallback to "Staff" if positionRole is empty
                    className="select appearance-none"
                  >
                    <option value="" disabled>
                      Select Position role
                    </option>
                    {["Staff", "Leader"].map((role) => (
                      <option key={role} value={role}>
                        {role}
                      </option>
                    ))}
                  </select>
                </div>{" "}
              </div>

              <div className="">
                <fieldset className="fieldset">
                  <legend className="fieldset-legend">Deskripsi Jabatan</legend>
                  <textarea
                    className="textarea w-full h-12"
                    placeholder="Bio"
                    value={positionDesc}
                    onChange={(e) => {
                      setPositionDesc(e.target.value);
                    }}
                  ></textarea>
                </fieldset>
              </div>

              <KostickStandardInput
                title="Kecerdasan Umum"
                aspect={kecerdasanUmum}
                setAspect={setKecerdasanUmum}
              />
              <KostickStandardInput
                title="Daya tangkap"
                aspect={dayaTangkap}
                setAspect={setDayaTangkap}
              />

              {aspectStandard.map((aspect, index) => (
                <KostickStandardInput
                  key={aspect.aspect}
                  title={`Aspek ${aspect.aspect.replace("S", "")}`}
                  aspect={aspect.Standard}
                  setAspect={(value: number) =>
                    updateAspectStandard(index, value)
                  }
                />
              ))}
            </div>

            <div className="flex flex-col p-4 space-y-6">
              {conditionsConfig.map((config) => (
                <ConditionInput
                  key={config.key}
                  title={config.title}
                  condition={config.type}
                  numCond={config.key}
                  handleOnChange={handleOnChange}
                />
              ))}

              <div className="modal-action">
                <h1 className="justify-center"> Click "esc" to close </h1>
                <button className="btn btn-custom" type="submit">
                  Edit
                </button>
              </div>
            </div>
          </form>
        </div>
      </dialog>

      <button
        className="btn btn-outline btn-sm btn-info"
        onClick={handleExport}
      >
        Export to Excel
      </button>

      <TableData
        title="Position"
        searchable
        onSearch={(query) => setSearchQuery(query)}
        data={filteredPositionData}
        columns={[
          { header: "Id", accessor: "id" },
          { header: "Position Name", accessor: "positionName" },
        ]}
        rowActions={(row) => (
          <>
            <button className="btn btn-outline btn-sm btn-warning">
              <a
                href={`http://localhost:3000/super-admin/position-detail/${row.id}`}
              >
                View
              </a>
            </button>
            <button
              className="btn btn-outline btn-sm btn-info"
              onClick={() => {
                const position = positionResponse?.data?.find(
                  (p: positionType) => p.id === row.id
                );
                if (position) editData(row.id, position);
              }}
            >
              Edit
            </button>
            <button
              className="btn btn-outline btn-sm btn-error"
              onClick={() => handleDelete(row.id)}
            >
              Delete
            </button>
          </>
        )}
      />
    </div>
  );
};

export default superPosition;
