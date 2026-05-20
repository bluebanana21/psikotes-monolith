import TableData from "../../components/tables";
import { useBreadcrumb } from "../../context/breadcrumbContext";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useAlert } from "../../components/alert";
import KostickStandardInput from "../../components/Kostick-standard-input";
import ConditionInput from "../../components/conditionInput";
import * as XLSX from "xlsx";
import type { positionType, responseType } from "../../interfaces/interfaces";
import { useModal } from "../../components/modal/Modal_alert";
import { MdDelete } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { useLoading } from "../../context/LoadingContext";
import { BiSolidEditAlt } from "react-icons/bi";
import { FaArrowRightLong } from "react-icons/fa6";
import { AiOutlineEye } from "react-icons/ai";
import { wsURL } from "../../types/sharedCode";

const buttonStyle: CSSProperties = {
  "--btn-text": "#E0B607",
  "--btn-text-hover": "#fff9e6",
  "--btn-icon": "#EBBF08",
  "--btn-icon-hover": "#fff9e6",
  "--btn-bg": "#E0B607",
  "--btn-bg-hover": "#7645FF",
} as CSSProperties;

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
  const { wrap } = useLoading();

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
      const newArr: any = [...prev];
      newArr[index] = { ...newArr[index], Standard: value };
      return newArr;
    });
  };

  const UploadExcelRef = useRef<any>(null);

  const [dragActive, setDragActive] = useState(false);
  const [exelError, setExelError] = useState<string | null>(null);

  const [file, setFile] = useState<File | null>(null);
  // const [conditions, setConditions] = useState(initialConditions);

  const openExcelModal = () => {
    if (UploadExcelRef.current) {
      UploadExcelRef.current.close();
      setTimeout(() => UploadExcelRef.current?.showModal(), 0);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setDragActive(false);

    const droppedFile = e.dataTransfer.files[0];
    if (!droppedFile) return;

    if (!droppedFile.name.match(/\.(xlsx|xls)$/)) {
      setExelError("File must be an Exel (.xlsx / .xls)");
      return;
    }

    setExelError(null);
    setFile(droppedFile);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleChangeFile = (e: any) => {
    const file = e.target.files[0];
    setFile(file);
  };

  const handleOnChange = (
    text: string,
    conditionName: string,
    partName: string,
  ) => {
    setConditions((prev: { [x: string]: any }) => ({
      ...prev,
      [conditionName]: {
        ...prev[conditionName],
        [partName]: text,
      },
    }));
  };

  const navigate = useNavigate();

  const handleDelete = async (positionId: number) => {
    const ok = await confirm({
      intent: "delete",
      title: "Delete Position",
      message:
        "This position will be permanently deleted. This action cannot be undone.",
      confirmText: "Delete position",
      cancelText: "Cancel",
    });

    if (!ok) return;

    try {
      const response = await fetch(`/api/delete-position/${positionId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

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

  const openUpdatePositionModal = (positionId: number) => {
    setSelectedPosition(positionId);
    updatePositionRef.current?.showModal();
  };

  const editData = (positionId: number, position: positionType) => {
    setPositionName(position.positionName);
    setPositionRole(position.positionRole);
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
    openUpdatePositionModal(positionId);
  };
  const handleUpdate = async (positionId: number) => {
    const ok = await confirm({
      intent: "edit",
      title: "Update Client",
      message: "This Client will be updated. Are you sure?",
      confirmText: "Update Client",
      cancelText: "Cancel",
    });
    if (!ok) {
      return;
    }

    await wrap(async () => {
      const aspectsData: any = {};
      aspectStandard.forEach((aspect) => {
        aspectsData[aspect.aspect] = aspect.Standard;
      });

      const response = await fetch(`/api/update-position/${positionId}`, {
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
      });

      if (response.ok) {
        showAlert("Position updated successfully", "success");
        updatePositionRef.current?.close();
      } else {
        showAlert("Failed to update position", "error");
      }
    });
  };

  const handleImport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      showAlert("please select an excel file first", "warning");
      return;
    }

    const reader = new FileReader();
    reader.onload = async (event) => {
      const data = new Uint8Array(event.target?.result as ArrayBuffer);
      const workbook = XLSX.read(data, { type: "array" });

      const sheetName: any = workbook.SheetNames[0];
      const worksheet: any = workbook.Sheets[sheetName];
      const rows: any[] = XLSX.utils.sheet_to_json(worksheet);

      console.log("rows is ", rows);

      for (const row of rows) {
        console.log("HIVE MIND");
        const payload = {
          position: row["positionName"],
          role: row["role"], // adjust if your sheet has a separate "role" column
          desc: row["desc"] ?? "", // adjust if your sheet has a "desc" column
          KU: row["norma_Kecerdasan_Umum"],
          DT: row["norma_daya_tangkap"],
          GS: row["norma_G"],
          LS: row["norma_L"],
          IS: row["norma_I"],
          TS: row["norma_T"],
          VS: row["norma_V"],
          SS: row["norma_S"],
          RS: row["norma_R"],
          DS: row["norma_D"],
          CS: row["norma_C"],
          ES: row["norma_E"],
          NS: row["norma_N"],
          AS: row["norma_A"],
          PS: row["norma_P"],
          XS: row["norma_X"],
          BS: row["norma_B"],
          OS: row["norma_O"],
          ZS: row["norma_Z"],
          KS: row["norma_K"],
          FS: row["norma_F"],
          WS: row["norma_W"],
          DS1: row["DS1"],
          DS2: row["DS2"],
          DI1: row["DI1"],
          DI2: row["DI2"],
          TD1: row["TD1"],
          TD2: row["TD2"],
        };

        await fetch("/api/create-P-C", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });
      }
    };

    reader.readAsArrayBuffer(file);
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
      }),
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

    fetch("/api/get-positions/")
      .then((res) => res.json())
      .then((data) => setPositionResponse(data))
      .catch((error) => console.error(`Error fetching positions: ${error}`));

    const ws = new WebSocket(wsURL);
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
            data.type === "INITIAL_DATA"
              ? data.payload.positions
              : data.payload,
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
    },
  );

  if (!positionResponse) {
    return <div>Loading positions...</div>;
  }

  return (
    <div>
      <dialog
        ref={UploadExcelRef}
        id="uploadExcel_Modal"
        className="modal modal-bottom sm:modal-middle"
      >
        <form
          method="dialog"
          className="modal-backdrop"
          onClick={() => UploadExcelRef.current?.close()}
        />

        <div className="modal-box max-w-xl relative">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Upload Exel</h3>
            <button
              type="button"
              className="btn btn-sm btn-circle btn-ghost"
              onClick={() => UploadExcelRef.current?.close()}
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleImport} className="flex flex-col gap-4">
            <label
              htmlFor="exel-upload"
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={`border-2 border-dashed opacity-40 rounded-xl p-8 cursor-pointer flex flex-col items-center justify-center gap-2 hover:bg-base-200 transition
                  ${dragActive ? "border-primary bg-primary/10" : "hover:bg-base-200"}`}
            >
              <div className="text-4xl opacity-60">
                <img
                  width="100"
                  height="100"
                  src="https://img.icons8.com/papercut/60/upload-to-cloud.png"
                  alt="upload-to-cloud"
                />
              </div>
              <p className="font-medium">
                {file ? file.name : "Select an Exel file to upload"}
              </p>

              <p className="text-sm opacity-60">
                {file
                  ? `${(file.size / 1024 / 1024).toFixed(2)} MB`
                  : "or drag and drop it here"}
              </p>

              <input
                id="exel-upload"
                type="file"
                accept=".xlsx,.xls"
                className="hidden"
                onChange={handleChangeFile}
              />
            </label>

            {exelError && (
              <div className="alert alert-error text-sm">{exelError}</div>
            )}

            {file && (
              <div className="flex items-center gap-3 border border-base-300 rounded-lg p-3">
                <div className="text-xl">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    x="0px"
                    y="0px"
                    width="20"
                    height="20"
                    viewBox="0 0 48 48"
                  >
                    <path
                      fill="#1b5e20"
                      d="M9,17.139c0-2.624,2.126-4.75,4.749-4.75H41v27.444C41,41.582,39.583,43,37.834,43H15.332	C11.835,43,9,40.164,9,36.667C9,36.667,9,17.139,9,17.139z"
                    ></path>
                    <path
                      fill="#43a047"
                      d="M9,22.75C9,20.126,11.126,18,13.749,18h14.418c-1.749,0-3.166,1.418-3.166,3.167v6	c0,1.749-1.417,3.167-3.166,3.167h-6.502c-3.497,0-6.332,2.836-6.332,6.333L9,22.75L9,22.75z"
                    ></path>
                    <path
                      fill="#9ccc65"
                      d="M9,11.333C9,7.836,11.835,5,15.332,5h12.941v13H15.332C11.835,18,9,20.836,9,24.333	C9,24.333,9,11.333,9,11.333z"
                    ></path>
                    <path
                      fill="#ccff90"
                      d="M28.166,5h9.668C39.582,5,41,6.418,41,8.166v6.668C41,16.582,39.582,18,37.834,18h-9.668	C26.417,18,25,16.582,25,14.834V8.166C25,6.418,26.417,5,28.166,5z"
                    ></path>
                    <path
                      fill="#2e7d32"
                      d="M7.5,23h10c1.933,0,3.5,1.567,3.5,3.5v10c0,1.933-1.567,3.5-3.5,3.5h-10C5.567,40,4,38.433,4,36.5	v-10C4,24.567,5.567,23,7.5,23z"
                    ></path>
                    <path
                      fill="#fff"
                      d="M16.965,36.357h-2.62L12.7,33.261c-0.059-0.109-0.104-0.194-0.135-0.258	c-0.027-0.067-0.057-0.145-0.088-0.23H12.45c-0.041,0.109-0.079,0.197-0.115,0.264c-0.036,0.068-0.079,0.151-0.129,0.251	l-1.706,3.068H8.03l2.965-4.864l-2.762-4.85h2.586l1.462,2.764c0.059,0.113,0.109,0.213,0.149,0.298	c0.045,0.081,0.09,0.178,0.135,0.291h0.027c0.063-0.131,0.112-0.235,0.149-0.311c0.041-0.076,0.095-0.178,0.162-0.304l1.516-2.736	h2.464l-2.802,4.776L16.965,36.357L16.965,36.357z"
                    ></path>
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{file.name}</p>
                </div>
                <button
                  type="button"
                  className="btn btn-xs btn-ghost"
                  onClick={() => setFile(null)}
                >
                  ✕
                </button>
              </div>
            )}

            <button className="btn btn-custom" type="submit">
              upload excel file
            </button>
          </form>
        </div>
      </dialog>

      <dialog
        ref={updatePositionRef}
        id="Invite_Modal"
        className="modal modal-bottom sm:modal-middle z-44"
      >
        <form
          method="dialog"
          className="modal-backdrop"
          onClick={() => updatePositionRef.current?.close()}
        />

        <div className="modal-box relative">
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <h3 className="font-semibold text-lg">Update position</h3>
            <button
              type="button"
              className="btn btn-sm btn-circle btn-ghost"
              onClick={() => updatePositionRef.current?.close()}
            >
              ✕
            </button>
          </div>

          <form
            method="dialog"
            className="space-y-8 px-6 py-4 max-h-[70vh] overflow-y-auto "
            onSubmit={() => handleUpdate(selectedPosition)}
          >
            <section className="space-y-4">
              <h4 className="font-medium opacity-70">Nama jabatan</h4>

              <div className="flex flex-col gap-4">
                <input
                  type="text"
                  placeholder="Jabatan name"
                  value={positionName}
                  onChange={(e) => setPositionName(e.target.value)}
                  className="input input-bordered w-full "
                />

                <select
                  onChange={(e) => setPositionRole(e.target.value)}
                  value={positionRole}
                  className="select select-bordered w-full"
                >
                  <option hidden>Select Position role</option>
                  {["Staff", "Leader"].map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>
            </section>

            <section className="space-y-2">
              <h4 className="font-medium opacity-70">Deskripsi Jabatan</h4>
              <textarea
                className="textarea textarea-bordered w-full min-h-20"
                placeholder="Deskripsi singkat jabatan"
                value={positionDesc}
                onChange={(e) => setPositionDesc(e.target.value)}
              />
            </section>

            <section className="space-y-4">
              <h4 className="font-medium opacity-70">Aspek Penilaian</h4>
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
            </section>

            <section className="space-y-4">
              <h4 className="font-medium opacity-70">Kondisi</h4>
              {conditionsConfig.map((config) => (
                <ConditionInput
                  key={config.key}
                  title={config.title}
                  condition={config.type}
                  numCond={config.key}
                  handleOnChange={handleOnChange}
                />
              ))}
            </section>

            <div className="modal-action">
              <button className="btn btn-custom w-full" type="submit">
                Update position
              </button>
            </div>
          </form>
        </div>
      </dialog>

      <TableData
        title="Position"
        searchable
        onSearch={(query) => setSearchQuery(query)}
        onExport={handleExport}
        onImport={openExcelModal}
        data={filteredPositionData}
        columns={[
          { header: "Id", accessor: "id" },
          { header: "Position Name", accessor: "positionName" },
        ]}
        rowActions={(row) => (
          <>
            <button
              className="btn btn-warning btn-custom-animated-view right btn-sm flex justify-center items-center w-16 overflow-hidden"
              style={buttonStyle}
              onClick={() => {
                navigate(`/super-admin/position-detail/${row.id}`);
              }}
            >
              <FaArrowRightLong className="arr-2 " />
              <span className="text arr-2">View</span>
              <span className="circle"></span>
              <AiOutlineEye className="arr-1" />
            </button>
            <button
              className="btn btn-outline btn-sm btn-info"
              onClick={() => {
                const position = positionResponse?.data?.find(
                  (p: positionType) => p.id === row.id,
                );
                if (position) editData(row.id, position);
              }}
            >
              Edit <BiSolidEditAlt />
            </button>
            <button
              className="btn btn-outline btn-sm btn-error"
              onClick={() => handleDelete(row.id)}
            >
              Delete <MdDelete />
            </button>
          </>
        )}
      />
    </div>
  );
};

export default superPosition;
