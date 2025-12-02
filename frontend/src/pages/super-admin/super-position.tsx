import TableData from "@/components/tables";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { useEffect, useRef, useState } from "react";
import { useAlert } from "../../components/alert";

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
  const [positionResponse, setCLientResponse] = useState<responseType>()
  const [positionName, setClientName] = useState("");
  const [selectedClient, setSelectedClient] = useState(0)
  const updatePositionRef = useRef<any>(null)

  const openUpdateClientModal = (userId: number) => { setSelectedClient(userId); updatePositionRef.current?.showModal(); };
  const { showAlert } = useAlert();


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

  useEffect(() => {
    setBreadcrumbs([{ label: "Position Data", path: "/super-admin/super-position" }]);

    fetch("http://localhost:3005/api/get-positions/").then((res) => res.json()).then((data) => { setCLientResponse(data) }).catch(error => console.error(`error fetching positions ${error}`));

  }, [setBreadcrumbs])

  var positionsData: any = positionResponse?.data?.map((position: positionType) => ({
    id: position.id, positionName: position.positionName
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
            <input
              type="text"
              placeholder="position Name"
              value={positionName}
              onChange={(e) => setClientName(e.target.value)}
            />
            <button className="btn-primary" type="submit">
              Update position
            </button>
          </form>

        </div>
      </dialog>



      <TableData
        title="Position"
        searchable
        onSearch={(e) => console.log(`search: ${e}`)}
        data={positionsData}
        columns={[
          { header: "Id", accessor: "id" },
          { header: "Position Name", accessor: "positionName" }
        ]}

        rowActions={(row) => (
          <>
            <button className="btn btn-outline btn-sm btn-warning" ><a href={`http://localhost:5173/position-detail/${row.id}`}>View</a></button>

            <button className="btn btn-outline btn-sm btn-info" onClick={() => openUpdateClientModal(row.id)}>Edit</button>
            <button className="btn btn-outline btn-sm btn-error" onClick={() => handleDelete(row.id)}>Delete</button>
          </>
        )}
      />
    </div>
  );

};

export default superPosition;
