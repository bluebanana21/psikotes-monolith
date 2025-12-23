import TableData from "@/components/tables";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { useEffect, useRef, useState } from "react";
import { useAlert } from "../../components/alert";
import KostickStandardInput from "../../components/Kostick-standard-input";
import ConditionInput from "../../components/conditionInput";
import * as XLSX from 'xlsx';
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
  { aspect: "WS", Standard: 0 }
];

const superPosition = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const [positionResponse, setPositionResponse] = useState<responseType>();
  const [positionName, setPositionName] = useState("");
  const [selectedPosition, setSelectedPosition] = useState(0);
  const updatePositionRef = useRef<any>(null);
  const [kecerdasanUmum, setKecerdasanUmum] = useState(0);
  const [dayaTangkap, setDayaTangkap] = useState(0);
  const [aspectStandard, setAspectStandard] = useState(initialAspect);
  const [searchQuery, setSearchQuery] = useState("");

  // Define conditions structure dynamically
  const conditionsConfig = [
    { key: "firstCond", title: "Kondisi 1", type: "Disarankan" as const },
    { key: "secondCond", title: "Kondisi 2", type: "Disarankan" as const },
    { key: "thirdCond", title: "Kondisi 3", type: "Dipertimbangkan" as const },
    { key: "fourthCond", title: "Kondisi 4", type: "Dipertimbangkan" as const },
    { key: "fifthCond", title: "Kondisi 5", type: "Tidak disarankan" as const },
    { key: "sixthCond", title: "Kondisi 6", type: "Tidak disarankan" as const },
  ];

  const initConditions: any = conditionsConfig.reduce((acc, config) => {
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

  const updateAspectStandard = (index: number, value: number) => {
    setAspectStandard((prev) => {
      const newArr = [...prev];
      newArr[index] = {
        ...newArr[index],
        Standard: value
      };
      return newArr;
    });
  };

  const openUpdatePositionModal = (userId: number) => {
    setSelectedPosition(userId);
    updatePositionRef.current?.showModal();
  };

  const { showAlert } = useAlert();
  const { confirm } = useModal();
  const wsRef = useRef<WebSocket | null>(null);
  const [conditions, setConditions] = useState(initConditions);

  const handleOnChange = (
    text: string,
    conditionName: string,
    partName: string
  ) => {
    setConditions((prev: any) => ({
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
      message: "This position will be permanently deleted. This action cannot be undone.",
      confirmText: "Delete position",
      cancelText: "Cancel"
    });

    if (!ok) return;
    try {
      console.log("delete this shit");
      const response = await fetch(`http://localhost:3005/api/delete-position/${positionId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        }
      });

      if (response.ok) {
        console.log(`DELETED USER !!!`);
      }
    } catch (error) {
      console.error(`CANT DELETE USER: ${error}`);
    }
  };

  // Dynamic editData function
  // Purpose: Populate the modal form with existing position data for editing
  const editData = (positionId: number, position: positionType) => {
    // Set basic fields
    setPositionName(position.positionName);
    setKecerdasanUmum(position.KUStandard);
    setDayaTangkap(position.DTStandard);

    // Dynamically set aspect standards based on initialAspect
    // This maps through each aspect in initialAspect and fetches its value from the position object
    const updatedAspects = initialAspect.map(aspect => {
      // Example: "GS" becomes "GStandard" to match the position object property
      const aspectKey = aspect.aspect.replace('S', '') + 'Standard';
      return {
        aspect: aspect.aspect,
        // Dynamically access position[aspectKey] (e.g., position.GStandard)
        Standard: position[aspectKey as keyof positionType] as number || 0
      };
    });

    setAspectStandard(updatedAspects);

    // Load conditions from position data if they exist
    if (position.conditions) {
      setConditions(position.conditions);
    } else {
      setConditions(initConditions); // Reset to empty if no conditions
    }

    openUpdatePositionModal(positionId);
  };

  const handleUpdate = async (userId: number) => {
    try {
      console.log(`update that shit`);

      // Build the aspects object dynamically from aspectStandard array
      const aspectsData: any = {};
      aspectStandard.forEach(aspect => {
        // Convert "GS" to "GS" as the key, and use its Standard value
        aspectsData[aspect.aspect] = aspect.Standard;
      });

      // OR using reduce (more concise):
      // const aspectsData = aspectStandard.reduce((acc, aspect) => {
      //   acc[aspect.aspect] = aspect.Standard;
      //   return acc;
      // }, {} as any);

      const response = await fetch(`http://localhost:3005/api/update-position/${userId}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          positionName: positionName,
          KU: kecerdasanUmum,
          DT: dayaTangkap,
          ...aspectsData,  // Spread all aspect values (GS: value, LS: value, etc.)
          ...conditions  // Include all 6 conditions
        })
      });

      if (response.ok) {
        console.log(`updated User`);
        showAlert("Position updated successfully", "success");
        updatePositionRef.current?.close();
      }
    } catch (error) {
      console.error(`User update error: ${error}`);
      showAlert("Something went wrong please try again", "error");
    }
  };

  const handleExport = () => {
    console.log(positionsData);
    var wb = XLSX.utils.book_new(),
      ws = XLSX.utils.json_to_sheet(positionsData);

    XLSX.utils.book_append_sheet(wb, ws, "MySheet1");
    XLSX.writeFile(wb, "MyExcel.xlsx");
  };

  useEffect(() => {
    setBreadcrumbs([{ label: "Position Data", path: "/super-admin/super-position" }]);

    fetch("http://localhost:3005/api/get-positions/")
      .then((res) => res.json())
      .then((data) => { setPositionResponse(data); })
      .catch(error => console.error(`error fetching positions ${error}`));

    const ws = new WebSocket("ws://localhost:3005");
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("WebSocket Connected in Modal");
      ws.send(JSON.stringify({ type: "GET_INITIAL_DATA" }));
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        switch (data.type) {
          case "POSITIONS_UPDATED":
            console.log("Positions updated:", data.payload);
            setPositionResponse(data.payload);
            break;
          case "INITIAL_DATA":
            setPositionResponse(data.payload.positions);
            break;
          default:
            console.log("Unknown message type:", data.type);
        }
      } catch (error) {
        console.error("Error parsing WebSocket message:", error);
      }
    };

    ws.onerror = (error) => {
      console.error("WebSocket error: ", error);
    };
  }, [setBreadcrumbs]);

  var positionsData: any = positionResponse?.data?.map((position: positionType) => ({
    id: position.id,
    'positionName': position.positionName,
    'norma_Kecerdasan_Umum': position.KUStandard,
    'norma_daya_tangkap': position.DTStandard,
    'norma_G': position.GStandard,
    'norma_L': position.LStandard,
    'norma_I': position.IStandard,
    'norma_T': position.TStandard,
    'norma_V': position.VStandard,
    'norma_S': position.SStandard,
    'norma_R': position.RStandard,
    'norma_D': position.DStandard,
    'norma_C': position.CStandard,
    'norma_E': position.EStandard,
    'norma_N': position.NStandard,
    'norma_A': position.AStandard,
    'norma_P': position.PStandard,
    'norma_X': position.XStandard,
    'norma_B': position.BStandard,
    'norma_O': position.OStandard,
    'norma_Z': position.ZStandard,
    'norma_K': position.KStandard,
    'norma_F': position.FStandard,
    'norma_W': position.WStandard
  }));

  const filteredPositionData = positionsData?.filter((position: positionType) => {
    if (!searchQuery) {
      return true;
    }

    const query = searchQuery.toLowerCase();

    return (
      position.id?.toString().includes(query) ||
      position.positionName?.toLowerCase().includes(query)
    );
  });

  console.log(positionsData);

  if (!positionResponse) {
    return <div>Positions not found</div>;
  }

  return (
    <div>
      <dialog
        ref={updatePositionRef}
        id="Invite_Modal"
        className="modal modal-bottom sm:modal-middle z-44"
      >
        <div className="modal-box relative">
          <form method="dialog"
            className="space-y-4 p-4"
            onSubmit={() => handleUpdate(selectedPosition)}
          >
            <div className="flex flex-col items-center">
              <div className="flex gap-5">
                <div className="flex flex-col w-full">
                  <h3>Jabatan name :</h3>
                  <input
                    type="text"
                    placeholder="Name"
                    value={positionName}
                    onChange={(e) => setPositionName(e.target.value)}
                    className="input input-bordered w-full"
                  />
                </div>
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
              {/* Dynamic aspect inputs */}
              {aspectStandard.map((aspect, index) => (
                <KostickStandardInput
                  key={aspect.aspect}
                  title={`Aspek ${aspect.aspect.replace("S", "")}`}
                  aspect={aspect.Standard}
                  setAspect={(value: number) => updateAspectStandard(index, value)}
                />
              ))}
            </div>

            <div className="flex flex-col p-4 space-y-6">
              {/* Dynamic condition inputs */}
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
                <button className="btn-primary" type="submit">
                  submit
                </button>
              </div>
            </div>
          </form>
        </div>
      </dialog>

      <button className="btn btn-outline btn-sm btn-info" onClick={handleExport}>
        Export to Excel
      </button>
      <TableData
        title="Position"
        searchable
        onSearch={(query) => setSearchQuery(query)}
        data={filteredPositionData}
        columns={[
          { header: "Id", accessor: "id" },
          { header: "Position Name", accessor: "positionName" }
        ]}
        rowActions={(row) => (
          <>
            <button className="btn btn-outline btn-sm btn-warning">
              <a href={`http://localhost:3000/super-admin/position-detail/${row.id}`}>View</a>
            </button>
            <button
              className="btn btn-outline btn-sm btn-info"
              onClick={() => {
                const position = positionResponse?.data?.find((p: positionType) => p.id === row.id);
                if (position) editData(row.id, position);
              }}>
              Edit
            </button>
            <button
              className="btn btn-outline btn-sm btn-error"
              onClick={() => handleDelete(row.id)}>
              Delete
            </button>
          </>
        )}
      />
    </div>
  );
};

export default superPosition;
