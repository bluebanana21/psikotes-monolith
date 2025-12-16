import TableData from "@/components/tables";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { useEffect, useRef, useState } from "react";
import { useAlert } from "../../components/alert";
import KostickStandardInput from "../../components/Kostick-standard-input";
import ConditionInput from "../../components/conditionInput";
import * as XLSX from 'xlsx';
import { error } from "console";

interface responseType {
  success: string;
  message: string;
  data: [];
}

interface positionType {
  id: string;
  positionName: string;
  KUStandard: number;
  DTStandard: number;
  GStandard: number;
  LStandard: number;
  IStandard: number;
  TStandard: number;
  VStandard: number,
  SStandard: number,
  RStandard: number,
  DStandard: number,
  CStandard: number,
  EStandard: number,
  NStandard: number,
  AStandard: number,
  PStandard: number,
  XStandard: number,
  BStandard: number,
  OStandard: number,
  ZStandard: number,
  KStandard: number,
  FStandard: number,
  WStandard: number
}

const superPosition = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const [positionResponse, setPositionResponse] = useState<responseType>()
  const [positionName, setPositionName] = useState("");
  const [selectedClient, setSelectedClient] = useState(0)
  const updatePositionRef = useRef<any>(null)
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

  const openUpdateClientModal = (userId: number) => { setSelectedClient(userId); updatePositionRef.current?.showModal(); };
  const { showAlert } = useAlert();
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
    try {
      console.log("delete this shit")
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
  }

  const handleUpdate = async (userId: number) => {
    try {
      console.log(`update that shit`);
      const response = await fetch(`http://localhost:3005/api/update-position/${userId}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ positionName: positionName })
      });

      if (response.ok) {
        console.log(`updated User`);

      }
    } catch (error) {
      console.error(`User registration error: ${error}`);
      showAlert("Something went wrong please try again", "success",);

    }
  }

  const handleExport = () => {
    console.log(positionsData)
    var wb = XLSX.utils.book_new(),
      ws = XLSX.utils.json_to_sheet(positionsData)

    XLSX.utils.book_append_sheet(wb, ws, "MySheet1");

    XLSX.writeFile(wb, "MyExcel.xlsx")
  }

  useEffect(() => {
    setBreadcrumbs([{ label: "Position Data", path: "/super-admin/super-position" }]);

    fetch("http://localhost:3005/api/get-positions/").then((res) => res.json()).then((data) => { setPositionResponse(data) }).catch(error => console.error(`error fetching positions ${error}`));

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
            setPositionResponse(data.payload);
            break;
          case "INITIAL_DATA":
            // Handle initial data if needed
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
      console.error("WebSocket error: ", error)
    }
  }, [setBreadcrumbs])

  var positionsData: any = positionResponse?.data?.map((position: positionType) => ({
    id: position.id, 'position name': position.positionName, 'norma Kecerdasan Umum': position.KUStandard, 'norma daya tangkap': position.DTStandard, 'norma G': position.GStandard, 'norma L': position.LStandard, 'norma I': position.IStandard, 'norma T': position.TStandard, 'norma V': position.VStandard, 'norma S': position.SStandard, 'norma R': position.RStandard, 'norma D': position.DStandard, 'norma C': position.CStandard, 'norma E': position.EStandard, 'norma N': position.NStandard, 'norma A': position.AStandard, 'norma P': position.PStandard, 'norma X': position.XStandard, 'norma B': position.BStandard, 'norma O': position.OStandard, 'norma Z': position.ZStandard, 'norma K': position.KStandard, 'norma F': position.FStandard, 'norma W': position.WStandard
  }));

  console.log(positionsData)

  if (!positionResponse) {
    return <div>Positions not found</div>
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
            onSubmit={() => handleUpdate(selectedClient)}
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
              <ConditionInput title="Kondisi 1" condition="disarankan" numCond="firstCond" handleOnChange={handleOnChange} />

              <ConditionInput title="Kondisi 2" condition="disarankan" numCond="secondCond" handleOnChange={handleOnChange} />

              <ConditionInput title="Kondisi 3" condition="dipertimbangkan" numCond="thirdCond" handleOnChange={handleOnChange} />


              <ConditionInput title="Kondisi 4" condition="dipertimbangkan" numCond="fourthCond" handleOnChange={handleOnChange} />

              <ConditionInput title="Kondisi 5" condition="tidakDisarankan" numCond="fifthCond" handleOnChange={handleOnChange} />

              <ConditionInput title="Kondisi 6" condition="tidakDisarankan" numCond="sixthCond" handleOnChange={handleOnChange} />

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
        onSearch={(e) => console.log(`search: ${e}`)}
        data={positionsData}
        columns={[
          { header: "Id", accessor: "id" },
          { header: "Position Name", accessor: "position name" }
        ]}

        rowActions={(row) => (
          <>
            <button className="btn btn-outline btn-sm btn-warning" ><a href={`http://localhost:3000/super-admin/position-detail/${row.id}`}>View</a></button>

            <button className="btn btn-outline btn-sm btn-info" onClick={() => openUpdateClientModal(row.id)}>Edit</button>
            <button className="btn btn-outline btn-sm btn-error" onClick={() => handleDelete(row.id)}>Delete</button>
          </>
        )}
      />
    </div>
  );

};

export default superPosition;
