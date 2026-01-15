import React, { useEffect, useRef, useState } from "react";
import { useAlert } from "./alert";
import { IoAdd, IoMailOpenOutline } from "react-icons/io5";
import KostickStandardInput from "./Kostick-standard-input";
import ConditionInput from "./conditionInput";
import readXlsxFile from "read-excel-file";
import { HiOutlineUserPlus } from "react-icons/hi2";
import { PiUploadDuotone, PiUserPlusDuotone } from "react-icons/pi";
import { SlPlus } from "react-icons/sl";
import { X } from "react-feather";
import type {
  clientType,
  positionType,
  responseType,
} from "@/interfaces/interfaces";
import {
  initialClient,
  initialConditions,
  initialUser,
  excelSchema,
} from "@/interfaces/inistialState";
import { IoMdAdd, IoMdClose } from "react-icons/io";

const Modal = () => {
  const InviteRef = useRef<any>(null);
  const AddUserRef = useRef<any>(null);
  const PositionRef = useRef<any>(null);
  const clientRef = useRef<any>(null);

  // exel const
  const UploadExcelRef = useRef<any>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [previewExel, setPreviewExel] = useState<any[]>([]);
  const [exelError, setExelError] = useState<string | null>(null);

  const { showAlert } = useAlert();

  // ------ fetch data ------
  const [position, setPosition] = useState<responseType>();
  const [client, setClient] = useState<responseType>();

  // ------ User Values ------
  const [name, setName] = useState(initialUser.name);
  const [email, setEmail] = useState(initialUser.Email);
  const [role, setRole] = useState(initialUser.role);
  const [userPosition, setUserPosition] = useState(initialUser.userPosition);
  const [userClient, setUserClient] = useState(initialUser.userClient);

  // ------- Client Values ------
  const [clientName, setClientname] = useState(initialClient.name);

  // ------ Position Values ------
  const [positionName, setPositionName] = useState("");
  const [positionDesc, setPositionDesc] = useState("");
  const [positionRole, setPositionRole] = useState("");
  const [kecerdasanUmum, setKecerdasanUmum] = useState(0);
  const [dayaTangkap, setDayaTangkap] = useState(0);
  const [GS, setGS] = useState(0);
  const [LS, setLS] = useState(0);
  const [IS, setIS] = useState(0);
  const [TS, setTS] = useState(0);
  const [VS, setVS] = useState(0);
  const [SS, setSS] = useState(0);
  const [RS, setRS] = useState(0);
  const [DS, setDS] = useState(0);
  const [CS, setCS] = useState(0);
  const [ES, setES] = useState(0);
  const [NS, setNS] = useState(0);
  const [AS, setAS] = useState(0);
  const [PS, setPS] = useState(0);
  const [XS, setXS] = useState(0);
  const [BS, setBS] = useState(0);
  const [OS, setOS] = useState(0);
  const [ZS, setZS] = useState(0);
  const [KS, setKS] = useState(0);
  const [FS, setFS] = useState(0);
  const [WS, setWS] = useState(0);

  // ------ Excel File ------
  const [file, setFile] = useState<File | null>(null);

  const [isLoading, setIsLoading] = useState(false);

  const [conditions, setConditions] = useState(initialConditions);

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

  const combineConditionParts = (condition: any) => {
    let parts = [];

    if (condition.media !== "") {
      parts = [
        condition.aspekValues,
        condition.operator,
        condition.value,
        condition.media,
        condition.aspekValues2,
        condition.operator2,
        condition.value2,
      ];
    } else {
      parts = [condition.aspekValues, condition.operator, condition.value];
    }

    return parts.filter((part) => part !== "").join("");
  };

  const getAllCombinedConditions = () => {
    return Object.entries(conditions)
      .map(([key, value]) => ({
        name: key,
        value: combineConditionParts(value as any),
      }))
      .filter((cond) => cond.value !== "");
  };

  const openAddModal = () => {
    if (AddUserRef.current) {
      AddUserRef.current.close();
      setTimeout(() => AddUserRef.current?.showModal(), 0);
    }
  };

  const openPositionModal = () => {
    if (PositionRef.current) {
      PositionRef.current.close();
      setTimeout(() => PositionRef.current?.showModal(), 0);
    }
  };

  const openClientModal = () => {
    if (clientRef.current) {
      clientRef.current.close();
      setTimeout(() => clientRef.current?.showModal(), 0);
    }
  };

  const openExcelModal = () => {
    if (UploadExcelRef.current) {
      UploadExcelRef.current.close();
      setTimeout(() => UploadExcelRef.current?.showModal(), 0);
    }
  };

  const closeModal = (ref: React.RefObject<HTMLDialogElement>) => {
    ref.current?.close();
  };

  const changeRole = (newRole: string): void => {
    setRole(newRole);
  };

  // logika exelllll

  const readExcel = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) {
      showAlert("Please select an exel file first", "warning");
      return;
    }

    setIsLoading(true);
    setUploadProgress(0);

    try {
      const rows = await readXlsxFile(file, { schema: excelSchema });
      const data = rows.rows;
      const total = data.length;

      for (let i = 0; i < total; i++) {
        const userData = data[i];

        const response = await fetch("http://localhost:3005/api/register", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: userData?.name,
            email: userData?.email,
            role: userData?.role,
            clientId: userData?.client,
            positionId: userData?.position,
          }),
        });

        if (!response.ok) {
          showAlert(
            `Error occured ${response.status} ${response.statusText}`,
            "error",
            InviteRef.current!
          );
          return;
        }

        const percent = Math.round(((i + 1) / total) * 100);
        setUploadProgress(percent);

        await new Promise((r) => setTimeout(r, 0)); // ⬅️ PENTING
      }

      showAlert("Successfully sent emails to users", "success");
      UploadExcelRef.current?.close();
    } catch (error) {
      console.error(`User registration error: ${error}`);
      showAlert("Something went wrong please try again", "error");
    } finally {
      setIsLoading(false);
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

  const uploadWithProgress = (payload: any) => {
    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();

      xhr.open("POST", "http://localhost:3005/api/register");
      xhr.setRequestHeader(
        "Authorization",
        `Bearer ${localStorage.getItem("token")}`
      );
      xhr.setRequestHeader("Content-Type", "application/json");

      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
          const percent = Math.round((e.loaded / e.total) * 100);
          setUploadProgress(percent);
        }
      };

      xhr.onload = () => {
        xhr.status === 200 ? resolve(xhr.response) : reject(xhr.statusText);
      };

      xhr.onerror = reject;

      xhr.send(JSON.stringify(payload));
    });
  };

  const handlePositionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const firstCondString = combineConditionParts(conditions.firstCond);
    const secondCondString = combineConditionParts(conditions.secondCond);
    const thirdCondString = combineConditionParts(conditions.thirdCond);
    const fourthCondString = combineConditionParts(conditions.fourthCond);
    const fifthCondString = combineConditionParts(conditions.fifthCond);
    const sixthCondString = combineConditionParts(conditions.sixthCond);

    console.log(`First conditions: ${firstCondString}`);

    try {
      const firstCondString = combineConditionParts(conditions.firstCond);
      console.log(`First conditions: ${firstCondString}`);

      const allConditions = getAllCombinedConditions();
      console.log(`all conditions: ${allConditions}`);

      let allPositionData = {
        position: positionName,
        role: positionRole,
        desc: positionDesc,
        KU: kecerdasanUmum,
        DT: dayaTangkap,
        GS,
        LS,
        IS,
        TS,
        VS,
        SS,
        RS,
        DS,
        CS,
        ES,
        NS,
        AS,
        PS,
        XS,
        BS,
        OS,
        ZS,
        KS,
        FS,
        WS,
        DS1: firstCondString,
        DS2: secondCondString,
        DI1: thirdCondString,
        DI2: fourthCondString,
        TD1: fifthCondString,
        TD2: sixthCondString,
      };

      const response = await fetch("http://localhost:3005/api/create-P-C", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(allPositionData),
      });

      console.log(response);

      if (response.ok) {
        showAlert(
          `Jabatan ${allPositionData.position} berhasil diregistrasi`,
          "success"
        );
        if (PositionRef.current) {
          PositionRef.current.close();
        }
      } else {
        showAlert(
          `Fail bro ${response.status} ${response.statusText}`,
          "error"
        );
      }

      console.log(`positionsData is ${allPositionData}`);

      for (const [key, value] of Object.entries(allPositionData)) {
        console.log(`${key}: ${value}`);
      }
    } catch (error) {
      console.error(`Position creation error: ${error}`);
      showAlert("Something went wrong please try again", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleClientSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:3005/api/create-client", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ clientName }),
      });

      console.log(response);

      if (response.ok) {
        showAlert(`Client ${clientName} berhasil diregistarsi`, "success");
        if (clientRef.current) {
          clientRef.current.close();
        }
      } else {
        showAlert(
          `Error occured: ${response.status} ${response.statusText}`,
          "error"
        );
      }
    } catch (error) {
      console.error(`User registration error: ${error}`);
      showAlert("Something went wrong please try again", "error");
    } finally {
      setClientname(initialClient.name);
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await fetch("http://localhost:3005/api/register", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: name,
          email: email,
          role: role,
          clientId: userClient,
          positionId: userPosition,
        }),
      });

      console.log(response.body);

      if (response.ok) {
        showAlert(`Register berhasil dikirim kepada ${email}`, "success");
        if (AddUserRef.current) {
          AddUserRef.current.close();
        }
      } else {
        showAlert(
          `Error occured: ${response.status} ${response.statusText}`,
          "error"
        );
      }
    } catch (error) {
      console.error(`User registration error: ${error}`);
      showAlert("Something went wrong please try again", "error");
    } finally {
      setName(initialUser.name);
      setEmail(initialUser.Email);
      setRole(initialUser.role);
      setUserPosition(initialUser.userPosition);
      setUserClient(initialUser.userClient);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetch(`http://localhost:3005/api/get-positions`)
      .then((res) => res.json())
      .then((data) => {
        setPosition(data);
      })
      .catch((error) => console.error(`error fetching positions ${error}`));

    fetch(`http://localhost:3005/api/get-clients`)
      .then((res) => res.json())
      .then((data) => {
        setClient(data);
      })
      .catch((error) => console.error(`error fetching clients ${error}`));

    // Initialize WebSocket connection
    const ws = new WebSocket("ws://localhost:3005");
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("WebSocket Connected in Modal");
      // Request initial data
      ws.send(JSON.stringify({ type: "GET_INITIAL_DATA" }));
    };

    ws.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data);

        // Handle different message types from server
        switch (data.type) {
          case "POSITIONS_UPDATED":
            console.log("Positions updated:", data.payload);
            setPosition(data.payload);
            break;
          case "CLIENTS_UPDATED":
            console.log("Clients updated:", data.payload);
            setClient(data.payload);
            break;
          case "INITIAL_DATA":
            // Handle initial data if needed
            if (data.payload.positions) {
              setPosition(data.payload.positions);
            }
            if (data.payload.clients) {
              setClient(data.payload.clients);
            }
            break;
          default:
            console.log("Unknown message type:", data.type);
        }
      } catch (error) {
        console.error("Error parsing WebSocket message:", error);
      }
    };

    ws.onerror = (error) => {
      console.error("WebSocket error:", error);
    };

    ws.onclose = () => {
      console.log("WebSocket disconnected");
    };

    // Cleanup on unmount
    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, []);

  if (!position) return <div>Position not found</div>;
  if (!client) return <div>Client not found</div>;

  //loading
  if (isLoading) {
    return (
      <div className="flex justify-center items-center">
        <span className="loading loading-dots loading-xl"></span>
      </div>
    );
  }

  return (
    <div>
      <div className="fab">
        <div
          tabIndex={0}
          role="button"
          className="btn btn-lg btn-circle bg-info/60"
        >
          <IoMdAdd className="text-white" />
        </div>
        <div className="fab-close">
          Close{" "}
          <span className="btn btn-circle btn-lg btn-error bg-red-700/70">
            <IoMdClose className="text-white"/>
          </span>
        </div>

        <div>
          <div className="bg-liquidglass px-3 py-1 rounded-lg">
            Invite User{" "}
          </div>
          <button
            className="btn btn-lg btn-circle bg-blue-400/50"
            onClick={openAddModal}
          >
            <IoMailOpenOutline />
          </button>
        </div>
        <div>
          <div className="bg-liquidglass px-3 py-1 rounded-lg">Add client </div>
          <button
            className="btn btn-lg btn-circle bg-yellow-300/50"
            onClick={openClientModal}
          >
            <HiOutlineUserPlus />
          </button>
        </div>
        <div>
          <div className="bg-liquidglass px-3 py-1 rounded-lg">
            Add New Position{" "}
          </div>

          <button
            className="btn btn-lg btn-circle bg-yellow-300/50"
            onClick={openPositionModal}
          >
            <PiUserPlusDuotone />
          </button>
        </div>
        <div>
          <div className="bg-liquidglass px-3 py-1 rounded-lg">
            Upload exel file{" "}
          </div>
          <button
            className="btn btn-lg btn-circle bg-green-300/50"
            onClick={openExcelModal}
          >
            <PiUploadDuotone />
          </button>
        </div>
      </div>

      {/* Add client UI */}
      <dialog
        ref={clientRef}
        id="Add_Client_Modal"
        className="modal modal-bottom sm:modal-middle"
      >
        {/* backdrop */}
        <form
          method="dialog"
          className="modal-backdrop"
          onClick={() => clientRef.current?.close()}
        />

        <div className="modal-box relative">
          {/* HEADER */}
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <h3 className="text-lg font-semibold">Add New Client</h3>
            <button
              type="button"
              className="btn btn-sm btn-circle btn-ghost"
              onClick={() => clientRef.current?.close()}
            >
              ✕
            </button>
          </div>

          {/* CONTENT */}
          <form onSubmit={handleClientSubmit} className="px-6 py-6 space-y-4">
            <input
              type="text"
              placeholder="Client name"
              value={clientName}
              onChange={(e) => setClientname(e.target.value)}
              className="input input-bordered w-full"
            />

            {/* ACTION */}
            <div className="pt-4">
              <button type="submit" className="btn btn-custom w-full">
                Create Client
              </button>
            </div>
          </form>
        </div>
      </dialog>

      {/* Add position UI */}
      <dialog
        ref={PositionRef}
        id="Invite_Modal"
        className="modal modal-bottom sm:modal-middle "
      >
        <form
          method="dialog"
          className="modal-backdrop"
          onClick={() => PositionRef.current?.close()}
        />

        <div className="modal-box relative">
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <h3 className="font-semibold text-lg">Add new positions</h3>
            <button
              type="button"
              className="btn btn-sm btn-circle btn-ghost"
              onClick={() => PositionRef.current?.close()}
            >
              ✕
            </button>
          </div>

          <form
            className="space-y-8 px-6 py-4 max-h-[70vh] overflow-y-auto "
            onSubmit={handlePositionSubmit}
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
                className="textarea textarea-bordered w-full min-h-[80px]"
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
                title="Daya Tangkap"
                aspect={dayaTangkap}
                setAspect={setDayaTangkap}
              />
              <KostickStandardInput
                title="Aspek G"
                aspect={GS}
                setAspect={setGS}
              />
              <KostickStandardInput
                title="Aspek L"
                aspect={LS}
                setAspect={setLS}
              />
              <KostickStandardInput
                title="Aspek I"
                aspect={IS}
                setAspect={setIS}
              />
              <KostickStandardInput
                title="Aspek T"
                aspect={TS}
                setAspect={setTS}
              />
              <KostickStandardInput
                title="Aspek V"
                aspect={VS}
                setAspect={setVS}
              />
              <KostickStandardInput
                title="Aspek S"
                aspect={SS}
                setAspect={setSS}
              />
              <KostickStandardInput
                title="Aspek R"
                aspect={RS}
                setAspect={setRS}
              />
              <KostickStandardInput
                title="Aspek D"
                aspect={DS}
                setAspect={setDS}
              />
              <KostickStandardInput
                title="Aspek C"
                aspect={CS}
                setAspect={setCS}
              />
              <KostickStandardInput
                title="Aspek E"
                aspect={ES}
                setAspect={setES}
              />
              <KostickStandardInput
                title="Aspek N"
                aspect={NS}
                setAspect={setNS}
              />
              <KostickStandardInput
                title="Aspek A"
                aspect={AS}
                setAspect={setAS}
              />
              <KostickStandardInput
                title="Aspek P"
                aspect={PS}
                setAspect={setPS}
              />
              <KostickStandardInput
                title="Aspek X"
                aspect={XS}
                setAspect={setXS}
              />
              <KostickStandardInput
                title="Aspek B"
                aspect={BS}
                setAspect={setBS}
              />
              <KostickStandardInput
                title="Aspek O"
                aspect={OS}
                setAspect={setOS}
              />
              <KostickStandardInput
                title="Aspek Z"
                aspect={ZS}
                setAspect={setZS}
              />
              <KostickStandardInput
                title="Aspek K"
                aspect={KS}
                setAspect={setKS}
              />
              <KostickStandardInput
                title="Aspek F"
                aspect={FS}
                setAspect={setFS}
              />
              <KostickStandardInput
                title="Aspek W"
                aspect={WS}
                setAspect={setWS}
              />
            </section>

            <section className="space-y-4">
              <h4 className="font-medium opacity-70">Kondisi</h4>

              <ConditionInput
                title="Kondisi 1"
                condition="Disarankan"
                numCond="firstCond"
                handleOnChange={handleOnChange}
              />

              <ConditionInput
                title="Kondisi 2"
                condition="Disarankan"
                numCond="secondCond"
                handleOnChange={handleOnChange}
              />

              <ConditionInput
                title="Kondisi 3"
                condition="Dipertimbangkan"
                numCond="thirdCond"
                handleOnChange={handleOnChange}
              />

              <ConditionInput
                title="Kondisi 4"
                condition="Dipertimbangkan"
                numCond="fourthCond"
                handleOnChange={handleOnChange}
              />

              <ConditionInput
                title="Kondisi 5"
                condition="Tidak disarankan"
                numCond="fifthCond"
                handleOnChange={handleOnChange}
              />

              <ConditionInput
                title="Kondisi 6"
                condition="Tidak disarankan"
                numCond="sixthCond"
                handleOnChange={handleOnChange}
              />
            </section>

            <div className="pt-4">
              <button type="submit" className="btn btn-custom w-full">
                Submit jabatan
              </button>
            </div>
          </form>
        </div>
      </dialog>

      {/* Upload exel UI */}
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

          <form onSubmit={readExcel} className="flex flex-col gap-4">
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

                  {isLoading && (
                    <progress
                      className="progress progress-primary w-full"
                      value={uploadProgress}
                      max="100"
                    />
                  )}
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

            <select
              onChange={(e) => setUserClient(Number(e.target.value))}
              className="select select-bordered w-full"
              value={userClient}
            >
              <option disabled value="">
                select client
              </option>
              {client.data.map((client: clientType) => (
                <option key={client.id} value={client.id}>
                  {client.clientName}
                </option>
              ))}
            </select>

            <select
              className="select select-bordered w-full"
              onChange={(e) => setUserPosition(e.target.value)}
              value={userPosition}
            >
              <option disabled value="">
                Select Position
              </option>
              {position.data?.map((position: positionType) => (
                <option key={position.id} value={position.id}>
                  {position.positionName}
                </option>
              ))}
            </select>

            <button className="btn btn-custom" type="submit">
              {isLoading ? "Uploading..." : "Upload exel file"}
            </button>
          </form>
        </div>
      </dialog>

      {/* Invite user */}
      <dialog
        ref={AddUserRef}
        id="AddUser_Modal"
        className="modal modal-bottom sm:modal-middle z-44"
      >
        <div className="modal-box relative">
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <h3 className="font-bold text-lg">Add new user</h3>
            <button
              onClick={() => AddUserRef.current?.close()}
              className="btn btn-sm btn-ghost"
            >
              ✕
            </button>
          </div>

          <form
            method="dialog"
            className="space-y-8 px-6 py-4 max-h-[70vh] overflow-y-auto"
            onSubmit={handleSubmit}
          >
            <div className="space-y-4">
              <h4 className="font-medium opacity-70 border-b border-dashed pb-2">
                Basic Information
              </h4>

              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input input-bordered w-full"
              />
              <input
                type="text"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input input-bordered border-dashed w-full"
              />
            </div>

            <div className="space-y-4">
              <h4 className="font-medium opacity-70 border-b border-dashed pb-2">
                User Access
              </h4>
            
            <select
              defaultValue={"admin"}
              className="select select-bordered w-full"
              onChange={(e) => changeRole(e.target.value)}
              value={role}
            >
              <option hidden={true}>Select Role</option>
              <option value="user">User</option>

              <option value="admin">Admin</option>
              <option value="super_admin">Super Admin</option>
            </select>

            <select
              onChange={(e) => setUserClient(Number(e.target.value))}
              value={userClient}
              className="select select-bordered w-full"
            >
              <option disabled value="">
                select client
              </option>
              {client.data.map((client: clientType) => (
                <option key={client.id} value={client.id}>
                  {client.clientName}
                </option>
              ))}
            </select>

            <select
              className="select select-bordered w-full"
              onChange={(e) => setUserPosition(e.target.value)}
              value={userPosition}
            >
              <div>
                <option hidden={true}>Select Position</option>
                {position.data?.map((position: positionType) => {
                  return (
                    <option key={position.id} value={position.id}>
                      {position.positionName}
                    </option>
                  );
                })}
              </div>
            </select>
            </div>

              <button
                className="btn btn-custom w-full"
                type="submit"
              >
                Register
              </button>
          </form>
        </div>

        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>
    </div>
  );
};

export default Modal;