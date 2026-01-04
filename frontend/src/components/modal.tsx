import React, { useEffect, useRef, useState } from "react";
import { useAlert } from "./alert";
import { IoMail, IoMailOpenOutline } from "react-icons/io5";
import KostickStandardInput from "./Kostick-standard-input";
import ConditionInput from "./conditionInput";
import readXlsxFile from "read-excel-file";
import { HiOutlineUserPlus } from "react-icons/hi2";
import { PiUploadDuotone, PiUserPlusDuotone } from "react-icons/pi";
import { SlPlus } from "react-icons/sl";
import type {
  clientType,
  positionType,
  responseType,
} from "@/interfaces/interfaces";

const Modal = () => {
  const InviteRef = useRef<any>(null);
  const AddUserRef = useRef<any>(null);
  const PositionRef = useRef<any>(null);
  const clientRef = useRef<any>(null);
  const UploadExcelRef = useRef<any>(null);
  const wsRef = useRef<WebSocket | null>(null);

  const { showAlert } = useAlert();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");

  const [position, setPosition] = useState<responseType>();
  const [userPosition, setUserPosition] = useState<any | null>(null);
  const [clientName, setClientname] = useState("");
  const [client, setClient] = useState<responseType>();
  const [clientPersada, setClientPersada] = useState(0);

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
  const [file, setFile] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const initConditions: any = {
    firstCond: {
      aspekValues: "",
      operator: "",
      value: "",
      media: "",
      aspekValues2: "",
      operator2: "",
      value2: "",
    },
    secondCond: {
      aspekValues: "",
      operator: "",
      value: "",
      media: "",
      aspekValues2: "",
      operator2: "",
      value2: "",
    },
    thirdCond: {
      aspekValues: "",
      operator: "",
      value: "",
      media: "",
      aspekValues2: "",
      operator2: "",
      value2: "",
    },
    fourthCond: {
      aspekValues: "",
      operator: "",
      value: "",
      media: "",
      aspekValues2: "",
      operator2: "",
      value2: "",
    },
    fifthCond: {
      aspekValues: "",
      operator: "",
      value: "",
      media: "",
      aspekValues2: "",
      operator2: "",
      value2: "",
    },
    sixthCond: {
      aspekValues: "",
      operator: "",
      value: "",
      media: "",
      aspekValues2: "",
      operator2: "",
      value2: "",
    },
  };

  const excelSchema = {
    id: {
      column: "No.",
      type: Number,
    },
    name: {
      column: "Nama",
      type: String,
    },
    email: {
      column: "Alamat Email",
      type: String,
    },
  };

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

  const changeRole = (newRole: string): void => {
    setRole(newRole);
  };

  const readExcel = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true)

    if (!file) {
      throw new Error(`error reading file`);
    }

    try {
      readXlsxFile(file, { schema: excelSchema }).then((rows) => {
        console.log(rows.rows);

        rows.rows.map(async (userData) => {
          const name = userData.name;
          const email = userData.email;

          const response = await fetch("http://localhost:3005/api/register", {
            method: "POST",
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              name,
              email,
              role: "user",
              clientId: clientPersada,
              positionId: userPosition,
            }),
          });

          if (!response.ok) {
            showAlert(
              `Fail bro ${response.status} ${response.statusText}`,
              "error",
              InviteRef.current!
            );
          }
        });
        console.log(`successfully sent emails to all the different users`);
        showAlert(
          `successfully sent emails to users`,
          "success",
        );
        if (UploadExcelRef.current) {

          UploadExcelRef.current.remove()
        }
      });
    } catch (error) {
      console.error(`User registration error: ${error}`);
      showAlert("Something went wrong please try again", "error");
    } finally {
      setIsLoading(false)
    }

  };

  const handleChangeFile = (event: any) => {
    const file = event.target.files[0];
    setFile(file);
  };

  const handlePositionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true)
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
          "success",
        );
        if (PositionRef.current) {

          PositionRef.current.remove()
        }
      } else {
        showAlert(
          `Fail bro ${response.status} ${response.statusText}`,
          "error",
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
      setIsLoading(false)
    }
  };

  const handleClientSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true)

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
        showAlert(
          `Client ${clientName} berhasil diregistarsi`,
          "success",
        );
        if (clientRef.current) {
          clientRef.current.remove()
        }
      } else {
        showAlert(
          `Error occured: ${response.status} ${response.statusText}`,
          "error",
        );
      }
    } catch (error) {
      console.error(`User registration error: ${error}`);
      showAlert("Something went wrong please try again", "error");
    } finally {
      setIsLoading(false)
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true)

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
          clientId: clientPersada,
          positionId: userPosition,
        }),
      });

      console.log(response);

      if (response.ok) {
        showAlert(
          `Register berhasil dikirim kepada ${email}`,
          "success",
        );
        if (AddUserRef.current) {
          AddUserRef.current.remove()
        }
      } else {
        showAlert(
          `Error occured: ${response.status} ${response.statusText}`,
          "error",
        );
      }
    } catch (error) {
      console.error(`User registration error: ${error}`);
      showAlert("Something went wrong please try again", "error");
    } finally {
      setIsLoading(false)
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

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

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

  if (isLoading) {
    return (
      <div className="flex justify-center items-center">
        <span className="loading loading-spinner loading-xl"></span>
      </div>
    );
  }

  return (
    <div>
      <div className="fab">
        <div
          tabIndex={0}
          role="button"
          className="btn btn-lg btn-circle bg-purple-500/70"
        >
          <SlPlus />
        </div>
        <div className="fab-close">
          Close{" "}
          <span className="btn btn-circle btn-lg btn-error bg-red-700/70">
            ✕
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

      <dialog
        ref={clientRef}
        id="Invite_Modal"
        className="modal modal-bottom sm:modal-middle z-44"
      >
        <input type="checkbox" id="my_modal_1" className="modal-toggle" />
        <div className="modal-box relative">
          <h3 className="font-bold text-lg">Add New Client</h3>
          <form
            method="dialog"
            className="space-y-4 p-4"
            onSubmit={handleClientSubmit}
          >
            <input
              type="text"
              placeholder="Name"
              value={clientName}
              onChange={(e) => setClientname(e.target.value)}
              className="input input-bordered w-full"
            />
            <div className="modal-action">
              <button className="btn-primary" type="submit">
                Make new Client
              </button>
            </div>
          </form>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>

      <dialog
        ref={PositionRef}
        id="Invite_Modal"
        className="modal modal-bottom sm:modal-middle "
      >
        <input type="checkbox" id="my_modal_1" className="modal-toggle" />
        <div className="modal-box  space-y-2 items-center">
          <h3 className="font-bold text-lg">Add new positions</h3>
          <form
            method="dialog"
            className="space-y-2 p-4"
            onSubmit={handlePositionSubmit}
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
                <div className="flex flex-col w-full">
                  <h3>Jenis jabatan:</h3>
                  <select
                    defaultValue={"Staff"}
                    onChange={(event) => setPositionRole(event.target.value)}
                    value={positionRole}
                    className="select appearance-none"
                  >
                    <div>
                      <option hidden={true}>Select Position role</option>
                      {["Staff", "Leader"].map((role) => (
                        <option id={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </div>
                  </select>
                </div>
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
            </div>

            <div className="flex flex-col p-4 space-y-6">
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

              <div className="modal-action">
                <button className="btn-primary" type="submit">
                  submit
                </button>
              </div>
            </div>
          </form>
        </div>
        <form method="dialog" className="modal-backdrop">
          <button>close</button>
        </form>
      </dialog>

      <dialog
        ref={UploadExcelRef}
        id="uploadExcel_Modal"
        className="modal modal-bottom s"
      >
        <div className="modal-box relative sm:modal-middle z-44">
          <form onSubmit={readExcel}>
            <input
              type="file"
              className="file-input"
              onChange={handleChangeFile}
            />
            <select
              defaultValue={1}
              onChange={(e) => setClientPersada(Number(e.target.value))}
              value={clientPersada}
              className="select appearance-none "
            >
              <div>
                <option hidden={true}> select client</option>
                {client.data.map((client: clientType) => {
                  return (
                    <option key={client.id} value={client.id}>
                      {client.clientName}
                    </option>
                  );
                })}
              </div>
            </select>
            <select
              defaultValue={"HR"}
              className="select appearance-none"
              onChange={(event) => setUserPosition(event.target.value)}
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

            <input type="submit" />
          </form>
        </div>
      </dialog>

      <dialog
        ref={AddUserRef}
        id="AddUser_Modal"
        className="modal modal-bottom sm:modal-middle z-44"
      >
        <input type="checkbox" id="my_modal_1" className="modal-toggle" />
        <div className="modal-box relative">
          <h3 className="font-bold text-lg">Add new user</h3>
          <form
            method="dialog"
            className="space-y-4 p-4"
            onSubmit={handleSubmit}
          >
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
              className="input input-bordered w-full"
            />
            <select
              defaultValue={"admin"}
              className="select appearance-none"
              onChange={(event) => changeRole(event.target.value)}
              value={role}
            >
              <option hidden={true}>Select Role</option>
              <option value="user">User</option>

              <option value="admin">Admin</option>
              <option value="super_admin">Super Admin</option>
            </select>
            <select
              defaultValue={1}
              onChange={(e) => setClientPersada(Number(e.target.value))}
              value={clientPersada}
              className="select appearance-none "
            >
              <div>
                <option hidden={true}> select client</option>
                {client.data.map((client: clientType) => {
                  return (
                    <option key={client.id} value={client.id}>
                      {client.clientName}
                    </option>
                  );
                })}
              </div>
            </select>

            <select
              defaultValue={"HR"}
              className="select appearance-none"
              onChange={(event) => setUserPosition(event.target.value)}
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

            <div className="modal-action">
              <button className="btn-primary" type="submit">
                Register
              </button>
            </div>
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
