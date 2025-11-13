import React, { useEffect, useRef, useState } from "react";
import { useAlert } from "./alert";
import { IoMail } from "react-icons/io5";
import { LiaUserPlusSolid } from "react-icons/lia";

interface responseType {
  success: string;
  message: string;
  data: [];
}

interface positionType {
  id: number;
  positionName: string;
}

const Modal = () => {
  const InviteRef = useRef<HTMLDialogElement>(null);
  const AddUserRef = useRef<HTMLDialogElement>(null);
  const PositionRef = useRef<HTMLDialogElement>(null);
  const { showAlert } = useAlert();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [userPosition, setUserPosition] = useState<any | null>(null);
  const [position, setPosition] = useState<responseType>();
  const [positionName, setPositionName] = useState("");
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

  const initConditions: any = {
    firstCond: {
      part1: "",
      part2: "",
      part3: "",
      part4: "",
      part5: "",
      part6: "",
    },
    secondCond: {
      part1: "",
      part2: "",
      part3: "",
      part4: "",
      part5: "",
      part6: "",
    },
    thirdCond: {
      part1: "",
      part2: "",
      part3: "",
      part4: "",
      part5: "",
      part6: "",
    },
    fourthCond: {
      part1: "",
      part2: "",
      part3: "",
      part4: "",
      part5: "",
      part6: "",
    },
    fifthCond: {
      part1: "",
      part2: "",
      part3: "",
      part4: "",
      part5: "",
      part6: "",
    },
    sixthCond: {
      part1: "",
      part2: "",
      part3: "",
      part4: "",
      part5: "",
      part6: "",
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
    const parts = [
      condition.part1,
      condition.part2,
      condition.part3,
      condition.part4,
      condition.part5,
      condition.part6,
    ];
    return parts.filter((part) => part !== "").join("");
  };

  // get all conditions
  const getAllCombinedConditions = () => {
    return Object.entries(conditions)
      .map(([key, value]) => ({
        name: key,
        value: combineConditionParts(value as any),
      }))
      .filter((cond) => cond.value !== "");
  };

  const Modal = () => InviteRef.current?.showModal();
  const openAddModal = () => AddUserRef.current?.showModal();
  const openPositionModal = () => PositionRef.current?.showModal();

  const changeRole = (newRole: string): void => {
    setRole(newRole);
  };

  const handlePositionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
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
          `Position berhasil dibuat kepada ${email}`,
          "success",
          InviteRef.current!
        );
      } else {
        showAlert(
          `Fail bro ${response.status} ${response.statusText}`,
          "error",
          InviteRef.current!
        );
      }

      console.log(`positionsData is ${allPositionData}`);

      for (const [key, value] of Object.entries(allPositionData)) {
        console.log(`${key}: ${value}`);
      }
    } catch (error) {
      console.error(`Position creation error: ${error}`);
      showAlert("Something went wrong please try again", "error");
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3005/api/register", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, role, position: userPosition }),
      });

      console.log(response);

      if (response.ok) {
        showAlert(
          `Register berhasil dibuat kepada ${email}`,
          "success",
          InviteRef.current!
        );
      } else {
        showAlert(
          `Fail bro ${response.status} ${response.statusText}`,
          "error",
          InviteRef.current!
        );
      }
    } catch (error) {
      console.error(`User registration error: ${error}`);
      showAlert("Something went wrong please try again", "error");
    }
  };

  useEffect(() => {
    fetch(`http://localhost:3005/api/get-positions`)
      .then((res) => res.json())
      .then((data) => {
        setPosition(data);
      })
      .catch((error) => console.error(`error fetching positions ${error}`));
  }, []);

  if (!position) return <div>Position not found</div>;

  return (
    <div>
      <div className="fab">
        <div
          tabIndex={0}
          role="button"
          className="btn btn-lg btn-circle btn-info"
        >
          0
        </div>
        <div className="fab-close">
          Close <span className="btn btn-circle btn-lg btn-error">✕</span>
        </div>
        <div>
          Invite user{" "}
          <button className="btn btn-lg btn-circle" onClick={Modal}>
            <IoMail />
          </button>
        </div>
        <div>
          Add New User{" "}
          <button className="btn btn-lg btn-circle" onClick={openAddModal}>
            <LiaUserPlusSolid />
          </button>
        </div>
        <div>
          Add New Position{" "}
          <button className="btn btn-lg btn-circle" onClick={openPositionModal}>
            <LiaUserPlusSolid />
          </button>
        </div>
      </div>

      <dialog
        ref={InviteRef}
        id="Invite_Modal"
        className="modal modal-bottom sm:modal-middle z-44"
      >
        <input type="checkbox" id="my_modal_1" className="modal-toggle" />
        <div className="modal-box relative">
          <h3 className="font-bold text-lg">Register user</h3>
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

      {/* TS IS UNREAL */}
      <dialog
        ref={PositionRef}
        id="Invite_Modal"
        className="modal modal-bottom sm:modal-middle "
      >
        <input type="checkbox" id="my_modal_1" className="modal-toggle" />
        <div className="modal-box  space-y-2 items-center">
          <h3 className="font-bold text-lg">Register user</h3>
          <form
            method="dialog"
            className="space-y-2 p-4"
            onSubmit={handlePositionSubmit}
          >
            <div className="flex flex-col items-center">
              <h3>jabatan name</h3>
              <input
                type="text"
                placeholder="Name"
                value={positionName}
                onChange={(e) => setPositionName(e.target.value)}
                className="input input-bordered w-full"
              />
              nilai standar kecerdasan umum
              <input
                type="number"
                placeholder="Input Min number"
                value={kecerdasanUmum}
                onChange={(e) => setKecerdasanUmum(e.target.valueAsNumber)}
                min={1}
                max={9}
                defaultValue={2}
                className="input input-bordered w-full"
              />
              nilai standar Daya tangkap
              <input
                type="number"
                placeholder="Input Min number"
                value={dayaTangkap}
                onChange={(e) => setDayaTangkap(e.target.valueAsNumber)}
                min={1}
                max={9}
                defaultValue={2}
                className="input input-bordered w-full"
              />
              nilai standar aspek G
              <input
                type="number"
                placeholder="Input Min number"
                value={GS}
                onChange={(e) => setGS(e.target.valueAsNumber)}
                min={1}
                max={9}
                defaultValue={2}
                className="input input-bordered w-full"
              />
              nilai standar aspek L
              <input
                type="number"
                placeholder="Input Min number"
                value={LS}
                onChange={(e) => setLS(e.target.valueAsNumber)}
                min={1}
                defaultValue={2}
                max={9}
                className="input input-bordered w-full"
              />
              nilai standar aspek I
              <input
                type="number"
                placeholder="Input Min number"
                value={IS}
                onChange={(e) => setIS(e.target.valueAsNumber)}
                min={1}
                max={9}
                defaultValue={2}
                className="input input-bordered w-full"
              />
              nilai standar aspek T
              <input
                type="number"
                placeholder="Input Min number"
                value={TS}
                onChange={(e) => setTS(e.target.valueAsNumber)}
                min={1}
                max={9}
                defaultValue={2}
                className="input input-bordered w-full"
              />
              nilai standar aspek V
              <input
                type="number"
                placeholder="Input Min number"
                value={VS}
                onChange={(e) => setVS(e.target.valueAsNumber)}
                min={1}
                max={9}
                defaultValue={2}
                className="input input-bordered w-full"
              />
              nilai standar aspek S
              <input
                type="number"
                placeholder="Input Min number"
                value={SS}
                onChange={(e) => setSS(e.target.valueAsNumber)}
                min={1}
                defaultValue={2}
                max={9}
                className="input input-bordered w-full"
              />
              nilai standar aspek R
              <input
                type="number"
                placeholder="Input Min number"
                value={RS}
                onChange={(e) => setRS(e.target.valueAsNumber)}
                min={1}
                defaultValue={2}
                max={9}
                className="input input-bordered w-full"
              />
              nilai standar aspek D
              <input
                type="number"
                placeholder="Input Min number"
                value={DS}
                onChange={(e) => setDS(e.target.valueAsNumber)}
                min={1}
                defaultValue={2}
                max={9}
                className="input input-bordered w-full"
              />
              nilai standar aspek C
              <input
                type="number"
                placeholder="Input Min number"
                value={CS}
                onChange={(e) => setCS(e.target.valueAsNumber)}
                min={1}
                defaultValue={2}
                max={9}
                className="input input-bordered w-full"
              />
              nilai standar aspek E
              <input
                type="number"
                placeholder="Input Min number"
                value={ES}
                onChange={(e) => setES(e.target.valueAsNumber)}
                min={1}
                defaultValue={2}
                max={9}
                className="input input-bordered w-full"
              />
              nilai standar aspek N
              <input
                type="number"
                placeholder="Input Min number"
                value={NS}
                onChange={(e) => setNS(e.target.valueAsNumber)}
                min={1}
                defaultValue={2}
                max={9}
                className="input input-bordered w-full"
              />
              nilai standar aspek A
              <input
                type="number"
                placeholder="Input Min number"
                value={AS}
                onChange={(e) => setAS(e.target.valueAsNumber)}
                min={1}
                defaultValue={2}
                max={9}
                className="input input-bordered w-full"
              />
              nilai standar aspek P
              <input
                type="number"
                placeholder="Input Min number"
                value={PS}
                onChange={(e) => setPS(e.target.valueAsNumber)}
                min={1}
                defaultValue={2}
                max={9}
                className="input input-bordered w-full"
              />
              nilai standar aspek X
              <input
                type="number"
                placeholder="Input Min number"
                value={XS}
                onChange={(e) => setXS(e.target.valueAsNumber)}
                min={1}
                defaultValue={2}
                max={9}
                className="input input-bordered w-full"
              />
              nilai standar aspek B
              <input
                type="number"
                placeholder="Input Min number"
                value={BS}
                onChange={(e) => setBS(e.target.valueAsNumber)}
                min={1}
                defaultValue={2}
                max={9}
                className="input input-bordered w-full"
              />
              nilai standar aspek O
              <input
                type="number"
                placeholder="Input Min number"
                value={OS}
                onChange={(e) => setOS(e.target.valueAsNumber)}
                min={1}
                defaultValue={2}
                max={9}
                className="input input-bordered w-full"
              />
              nilai standar aspek Z
              <input
                type="number"
                placeholder="Input Min number"
                value={ZS}
                onChange={(e) => setZS(e.target.valueAsNumber)}
                min={1}
                defaultValue={2}
                max={9}
                className="input input-bordered w-full"
              />
              nilai standar aspek K
              <input
                type="number"
                placeholder="Input Min number"
                value={KS}
                onChange={(e) => setKS(e.target.valueAsNumber)}
                min={1}
                defaultValue={2}
                max={9}
                className="input input-bordered w-full"
              />
              nilai standar aspek F
              <input
                type="number"
                placeholder="Input Min number"
                value={FS}
                onChange={(e) => setFS(e.target.valueAsNumber)}
                min={1}
                defaultValue={2}
                max={9}
                className="input input-bordered w-full"
              />
              nilai standar aspek W
              <input
                type="number"
                placeholder="Input Min number"
                value={WS}
                onChange={(e) => setWS(e.target.valueAsNumber)}
                min={1}
                defaultValue={2}
                max={9}
                className="input input-bordered w-full"
              />
            </div>







            <div className="flex flex-col p-4 space-y-6">
              <div className="p-4 bg-green-50 border border-green-200 rounded-xl space-y-2">
                <h3>Kondisi 1 (Disarankan)</h3>
                <div className="flex item-center gap-2">
                  <select
                    defaultValue={"test1"}
                    className="select appearance-none"
                    onChange={(event) =>
                      handleOnChange(
                        event.target.value,
                        "firstCond",
                        "aspekValues"
                      )
                    }
                  >
                    <option value="">Pilih aspek</option>
                    <option value={"userScores.kecerdasanUmum"}>
                      Kecerdasan Umum
                    </option>
                    <option value={"userScores.dayaTangkap"}>
                      Daya Tangkap
                    </option>
                    <option value={"userScores.G"}>Aspek G</option>
                  </select>

                  <select
                    defaultValue={"test1"}
                    className="select appearance-none"
                    onChange={(event) =>
                      handleOnChange(
                        event.target.value,
                        "firstCond",
                        "operator"
                      )
                    }
                  >
                    <option value="">Pilih operator</option>
                    <option value={">"}>lebih dari</option>
                    <option value={">="}>lebih dari atau sama dengan</option>
                    <option value={"<"}>kurang dari</option>
                    <option value={"<="}>kurang dari atau sama dengan</option>
                    <option value={"=="}>sama dengan</option>
                  </select>

                  <select
                    defaultValue={"test1"}
                    className="select appearance-none"
                    onChange={(event) =>
                      handleOnChange(event.target.value, "firstCond", "value")
                    }
                  >
                    <option value="">Pilih nilai</option>
                    <option value={"2"}>2</option>
                    <option value={"3"}>3</option>
                    <option value={"4"}>4</option>
                    <option value={"KU"}>angka standar kecerdasan umum</option>
                  </select>
                </div>
                &
                <div className="flex item-center gap-2">
                  <select
                    defaultValue={"test1"}
                    className="select appearance-none"
                    onChange={(event) =>
                      handleOnChange(event.target.value, "firstCond", "aspekValues")
                    }
                  >
                    <option value="">Pilih aspek</option>
                    <option value={"userScores.kecerdasanUmum"}>
                      Kecerdasan Umum
                    </option>
                    <option value={"userScores.dayaTangkap"}>
                      Daya Tangkap
                    </option>
                    <option value={"userScores.G"}>Aspek G</option>
                  </select>
                  <select
                    defaultValue={"test1"}
                    className="select appearance-none"
                    onChange={(event) =>
                      handleOnChange(event.target.value, "firstCond", "operator")
                    }
                  >
                    <option value="">Pilih operator</option>
                    <option value={">"}>lebih dari</option>
                    <option value={">="}>lebih dari atau sama dengan</option>
                  </select>
                  <select
                    defaultValue={"test1"}
                    className="select appearance-none"
                    onChange={(event) =>
                      handleOnChange(event.target.value, "firstCond", "value")
                    }
                  >
                    <option value="">Pilih nilai</option>
                    <option value={"2"}>2</option>
                    <option value={"3"}>3</option>
                    <option value={"4"}>4</option>
                    <option value={"DTStandard"}>
                      angka standar daya tangkap
                    </option>
                  </select>{" "}
                </div>
              </div>

              <div className="p-4 bg-green-50 border border-green-200 rounded-xl space-y-2">
             Kondisi 2 (Disarankankan)
              <div className="flex item-center gap-2">
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "thirdCond", "part1")
                  }
                >
                  <option value={"unmetStandards"}>
                    angka di luar kecerdasan umum atau daya tangkap
                  </option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "thirdCond", "part2")
                  }
                >
                  <option value={" > "}>lebih dari</option>
                  <option value={" >= "}>lebih dari atau sama dengan</option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "thirdCond", "part3")
                  }
                >
                  <option value={"3"}>3</option>
                  <option value={"4"}>4</option>
                  <option value={"5"}>5</option>
                </select>
              </div>
              &
              <div className="flex item-center gap-2">
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "thirdCond", "part4")
                  }
                >
                  <option value={"unmetStandards"}>
                    angka di luar kecerdasan umum atau daya tangkap
                  </option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "thirdCond", "part5")
                  }
                >
                  <option value={" > "}>kurang dari</option>
                  <option value={" >= "}>kurang dari atau sama dengan</option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "thirdCond", "part6")
                  }
                >
                  <option value={"3"}>3</option>
                  <option value={"4"}>4</option>
                  <option value={"5"}>5</option>
                </select>
              </div>
              </div>
              
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl space-y-2">
              Kondisi 3 (Diperimbangkan)
              <div className="flex item-center gap-2">
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "thirdCond", "part1")
                  }
                >
                  <option value={"unmetStandards"}>
                    angka di luar kecerdasan umum atau daya tangkap
                  </option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "thirdCond", "part2")
                  }
                >
                  <option value={" > "}>lebih dari</option>
                  <option value={" >= "}>lebih dari atau sama dengan</option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "thirdCond", "part3")
                  }
                >
                  <option value={"3"}>3</option>
                  <option value={"4"}>4</option>
                  <option value={"5"}>5</option>
                </select>
              </div>
              &
              <div className="flex item-center gap-2">
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "thirdCond", "part4")
                  }
                >
                  <option value={"unmetStandards"}>
                    angka di luar kecerdasan umum atau daya tangkap
                  </option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "thirdCond", "part5")
                  }
                >
                  <option value={" > "}>kurang dari</option>
                  <option value={" >= "}>kurang dari atau sama dengan</option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "thirdCond", "part6")
                  }
                >
                  <option value={"3"}>3</option>
                  <option value={"4"}>4</option>
                  <option value={"5"}>5</option>
                </select>
              </div>
              </div>

              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-xl space-y-2">
              Kondisi 4 (Diperimbangkan)
              <div className="flex item-center gap-2">
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "fourthCond", "part1")
                  }
                >
                  <option value={"userScores.kecerdasanUmum"}>
                    Kecerdasan Umum
                  </option>
                  <option value={"userScores.dayaTangkap"}>Daya Tangkap</option>
                  <option value={"userScores.G"}>Aspek G</option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "fourthCond", "part2")
                  }
                >
                  <option value={"=="}>sama dengan</option>
                  <option value={"<"}>kurang dari</option>
                  <option value={"<="}>kurang dari atau sama dengan</option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "fourthCond", "part3")
                  }
                >
                  <option value={"0"}>0</option>
                  <option value={"1"}>1</option>
                  <option value={"2"}>2</option>

                  <option value={"3"}>3</option>
                </select>
              </div>
              &
              <div className="flex item-center gap-2">
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "fourthCond", "part4")
                  }
                >
                  <option value={"userScores.kecerdasanUmum"}>
                    Kecerdasan Umum
                  </option>
                  <option value={"userScores.dayaTangkap"}>Daya Tangkap</option>
                  <option value={"userScores.G"}>Aspek G</option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "fourthCond", "part5")
                  }
                >
                  <option value={"<"}>kurang dari</option>
                  <option value={"<="}>kurang dari atau sama dengan</option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "fourthCond", "part6")
                  }
                >
                  <option value={"0"}>0</option>
                  <option value={"1"}>1</option>
                  <option value={"2"}>2</option>

                  <option value={"3"}>3</option>
                </select>
              </div>
              </div>

              <div className="p-4 bg-red-50 border border-red-200 rounded-xl space-y-2">
              Kondisi 5 (Tidak disarankan)
              <div className="flex item-center gap-2">
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "fifthCond", "part1")
                  }
                >
                  <option value={"userScores.kecerdasanUmum"}>
                    Kecerdasan Umum
                  </option>
                  <option value={"userScores.dayaTangkap"}>Daya Tangkap</option>
                  <option value={"userScores.G"}>Aspek G</option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "fifthCond", "part2")
                  }
                >
                  <option value={"=="}>sama dengan</option>
                  <option value={"<"}>kurang dari</option>
                  <option value={"<="}>kurang dari atau sama dengan</option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "fifthCond", "part3")
                  }
                >
                  <option value={"0"}>0</option>
                  <option value={"1"}>1</option>
                  <option value={"2"}>2</option>

                  <option value={"3"}>3</option>
                </select>
              </div>
              &
              <div className="flex item-center gap-2">
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "fifthCond", "part4")
                  }
                >
                  <option value={"userScores.kecerdasanUmum"}>
                    Kecerdasan Umum
                  </option>
                  <option value={"userScores.dayaTangkap"}>Daya Tangkap</option>
                  <option value={"userScores.G"}>Aspek G</option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "fifthCond", "part5")
                  }
                >
                  <option value={"=="}>sama dengan</option>
                  <option value={"<"}>kurang dari</option>
                  <option value={"<="}>kurang dari atau sama dengan</option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "fifthCond", "part6")
                  }
                >
                  <option value={"0"}>0</option>
                  <option value={"1"}>1</option>
                  <option value={"2"}>2</option>

                  <option value={"3"}>3</option>
                </select>
              </div>
              </div>

              <div className="p-4 bg-red-50 border border-red-200 rounded-xl space-y-2">
              Kondisi 6 (Tidak disarankan)
              <div className="flex item-center gap-2">
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "sixthCond", "part1")
                  }
                >
                  <option value={"unmetStandards"}>
                    angka di luar kecerdasan umum atau daya tangkap (yang bawa
                    standar)
                  </option>
                  <option value={"unmetStandards"}>
                    angka di luar daya tangkap (yang bawa standar)
                  </option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "sixthCond", "part2")
                  }
                >
                  <option value={">"}>lebih dari</option>
                  <option value={">="}>lebih dari atau sama dengan</option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "sixthCond", "part3")
                  }
                >
                  <option value={"1"}>4</option>
                  <option value={"5"}>5</option>
                  <option value={"2"}>6</option>
                </select>
              </div>
              &
              <div className="flex item-center gap-2">
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "sixthCond", "part4")
                  }
                >
                  <option value={"G"}>Aspek G</option>
                  <option value={"A"}>Aspek A</option>

                  <option value={"S"}>Aspek S</option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "sixthCond", "part5")
                  }
                >
                  <option value={"<"}>kurang dari</option>
                  <option value={"<="}>kurang dari atau sama dengan</option>
                </select>
                <select
                  defaultValue={"test1"}
                  className="select appearance-none"
                  onChange={(event) =>
                    handleOnChange(event.target.value, "sixthCond", "part6")
                  }
                >
                  <option value={"1"}>1</option>
                  <option value={"2"}>2</option>
                </select>
              </div>
              </div>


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
      {/* ts */}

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
              defaultValue={"HR"}
              className="select appearance-none"
              onChange={(event) => setUserPosition(event.target.value)}
              value={userPosition}
            >
              <div>
                <option hidden={true}>Select Position</option>
                {position.data.map((position: positionType) => {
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
