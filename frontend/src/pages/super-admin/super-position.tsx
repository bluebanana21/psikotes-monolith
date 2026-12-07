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
import UploadExcelModal from "../../components/excel_upload";
import { useWebSocketData } from "../../types/useWebsocketData";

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

  const [positionName, setPositionName] = useState("");
  const [positionDesc, setPositionDesc] = useState("");
  const [positionRole, setPositionRole] = useState("");
  const [selectedPosition, setSelectedPosition] = useState(0);
  const [kecerdasanUmum, setKecerdasanUmum] = useState(0);
  const [dayaTangkap, setDayaTangkap] = useState(0);
  const [aspectStandard, setAspectStandard] = useState(initialAspect);
  const [searchQuery, setSearchQuery] = useState("");
  const [conditions, setConditions] = useState(initConditions);
  const [file, setFile] = useState<File | null>(null);

  const updatePositionRef = useRef<any>(null);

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

  const openExcelModal = () => {
    if (UploadExcelRef.current) {
      UploadExcelRef.current.close();
      setTimeout(() => UploadExcelRef.current?.showModal(), 0);
    }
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

      let successCount = 0;
      let failed: string[] = [];

      for (const row of rows) {
        console.log("HIVE MIND");
        const payload = {
          position: row["positionName"],
          role: row["role"],
          desc: row["desc"] ?? "",
          KU: row["norma_kecerdasan_umum"],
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

        console.log("payload: ", payload);

        const resp = await fetch("/api/create-P-C", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (resp.ok) {
          successCount++;
        } else {
          failed.push(row["positionName"]);
        }
      }

      if (failed.length === 0) {
        showAlert("Semua jabatan berhasil disimpan", "success");
      } else if (successCount === 0) {
        showAlert("Tidak ada jabatan yang tersimpan", "error");
      } else {
        showAlert("beberapa jabatan gagal tersimpan", "warning");
      }
    };
    reader.readAsArrayBuffer(file);

    UploadExcelRef.current.close();
    setFile(null);
  };

  const handleExport = () => {
    const exportData = positionResponse?.data?.map((position: any) => ({
      id: position.id,
      positionName: position.positionName,
      role: position.positionRole,
      desc: position.positionDesc,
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
      "aturan disarankan 1": position.DS1,
      "aturan disarankan 2": position.DS2,
      "aturan dipertimbangkan 1": position.DI1,
      "aturan dipertimbangkan 2": position.DI2,
      "aturan tidak disarankan 1": position.TD1,
      "aturan tidak disarankan 2": position.TD2,
    }));

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(exportData || []);
    XLSX.utils.book_append_sheet(wb, ws, "Positions");
    XLSX.writeFile(wb, "positions-export.xlsx");
  };

  const { data: positionResponse } = useWebSocketData<responseType>({
    fetchUrl: "/api/get-positions/",
    wsUrl: wsURL,
    messageTypes: ["POSITIONS_UPDATED", "INITIAL_DATA"],
  });

  useEffect(() => {
    setBreadcrumbs([
      {
        label: "Position Data",
        path: "/super-admin/super-position",
      },
    ]);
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
    return <div>Positions not found.</div>;
  }

  return (
    <div>
      <UploadExcelModal
        excelRef={UploadExcelRef}
        handleImport={handleImport}
        fileState={file}
        setFileState={setFile}
        templateFile="../../../docs/import-jabatan.xlsx"
      />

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
