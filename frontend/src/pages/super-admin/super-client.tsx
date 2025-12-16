import TableData from "@/components/tables";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { useEffect, useRef, useState } from "react";
import { useAlert } from "../../components/alert";
import * as XLSX from 'xlsx';
import type { clientType, responseType } from "@/interfaces/interfaces";

const superClient = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const [clientResponse, setCLientResponse] = useState<responseType>()
  const [clientName, setClientName] = useState("");
  const [selectedClient, setSelectedClient] = useState(0)
  const updateClientRef = useRef<any>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const wsRef = useRef<WebSocket | null>(null);

  const openUpdateClientModal = (userId: number) => { setSelectedClient(userId); updateClientRef.current?.showModal(); };
  const { showAlert } = useAlert();


  const handleDelete = async (clientId: number) => {
    try {
      console.log("delete this shit")
      const response = await fetch(`http://localhost:3005/api/delete-client/${clientId}`, {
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
      const response = await fetch(`http://localhost:3005/api/update-client/${userId}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ clientName: clientName })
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
    console.log(clientsData)
    var wb = XLSX.utils.book_new(),
      ws = XLSX.utils.json_to_sheet(clientsData)

    XLSX.utils.book_append_sheet(wb, ws, "MySheet1");

    XLSX.writeFile(wb, "MyExcel.xlsx")
  }

  useEffect(() => {
    setBreadcrumbs([{ label: "Client Data", path: "/super-admin/super-client" }]);

    fetch("http://localhost:3005/api/get-clients/").then((res) => res.json()).then((data) => { setCLientResponse(data) }).catch(error => console.error(`error fetching clients${error}`));

    const ws = new WebSocket("ws://localhost:3005");
    wsRef.current = ws

    ws.onopen = () => {
      console.log("websocket connected in modal");

      ws.send(JSON.stringify({ type: "GET_INITIAL_DATA" }));
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        switch (data.type) {
          case "CLIENTS_UPDATED":
            console.log("clients updated", data.payload);
            setCLientResponse(data.payload)
            break;
          case "INITIAL_DATA":
            setCLientResponse(data.payload)
            break;
          default:
            break;
        }
      } catch (error) {

      }
    }

  }, [setBreadcrumbs])

  var clientsData: any = clientResponse?.data?.map((client: clientType) => ({
    id: client.id, 'client name': client.clientName
  }));

  const filteredClientsData = clientsData?.filter((client: clientType) => {
    if (!searchQuery) {
      return true;
    }

    const query = searchQuery.toLowerCase()
    return (
      client.id?.toString().includes(query) || client.clientName?.toLowerCase().includes(query)
    )
  })

  console.log(clientsData)

  if (!clientResponse) {
    return <div>Clients not found</div>
  }

  return (
    <div>
      <dialog
        ref={updateClientRef}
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
              placeholder="client Name"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
            />
            <button className="btn-primary" type="submit">
              Update client
            </button>
          </form>

        </div>
      </dialog>


      <button className="btn btn-outline btn-sm btn-info" onClick={handleExport}>
        Export to Excel
      </button>
      <TableData
        title="Clients"
        searchable
        onSearch={(query) => setSearchQuery(query)}
        data={filteredClientsData}
        columns={[
          { header: "Id", accessor: "id" },
          { header: "Client Name", accessor: "client name" }
        ]}

        rowActions={(row) => (
          <>
            <button className="btn btn-outline btn-sm btn-info" onClick={() => openUpdateClientModal(row.id)}>Edit</button>
            <button className="btn btn-outline btn-sm btn-error" onClick={() => handleDelete(row.id)}>Delete</button>
          </>
        )}
      />
    </div>
  );

};

export default superClient;
