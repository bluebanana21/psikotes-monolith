import TableData from "../../components/tables";
import { useBreadcrumb } from "../../context/breadcrumbContext";
import React, { useEffect, useRef, useState } from "react";
import { useAlert } from "../../components/alert";
import * as XLSX from "xlsx";
import type { clientType, responseType } from "@/interfaces/interfaces";
import { useModal } from "../../components/modal/Modal_alert";
import { HiOutlineTrash, HiTrash } from "react-icons/hi2";
import { BiSolidEditAlt } from "react-icons/bi";
import { wsURL } from "../../types/sharedCode";
import UploadExcelModal from "../../components/excel_upload";

const superClient = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const [clientResponse, setClientResponse] = useState<responseType>();
  const [clientName, setClientName] = useState("");
  const [selectedClient, setSelectedClient] = useState(0);
  const updateClientRef = useRef<any>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const wsRef = useRef<WebSocket | null>(null);
  const UploadExcelRef = useRef<any>(null);
  const [file, setFile] = useState<File | null>(null);

  const { showAlert } = useAlert();
  const { confirm } = useModal();

  const openExcelModal = () => {
    if (UploadExcelRef.current) {
      UploadExcelRef.current.close();
      setTimeout(() => UploadExcelRef.current?.showModal(), 0);
    }
  };

  const handleDelete = async (clientId: number) => {
    const ok = await confirm({
      intent: "delete",
      title: "Delete client",
      message:
        "This client will be permanently deleted. This action cannot be undone.",
      confirmText: "Delete client",
      cancelText: "Cancel",
    });

    if (!ok) {
      return;
    }

    try {
      const response = await fetch(`/api/delete-client/${clientId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (response.ok) {
        showAlert("Client berhasil dihapus", "success");
        console.log(`DELETED USER !!!`);
      } else {
        showAlert("Gagal menghapus client", "error");
      }
    } catch (error) {
      showAlert("Gagal menghapus client", "error");
      console.error(`CANT DELETE USER: ${error}`);
    }
  };

  const openUpdateClientModal = (clientId: number) => {
    setSelectedClient(clientId);
    updateClientRef.current?.showModal();
  };

  const editData = (clientId: number, clientName: string) => {
    setClientName(clientName);
    openUpdateClientModal(clientId);
  };

  const handleUpdate = async (clientId: number) => {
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
    try {
      const response = await fetch(`/api/update-client/${clientId}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ clientName: clientName }),
      });
      if (response.ok) {
        showAlert("Client berhasil diedit", "success");
        console.log(`updated User`, "error");
      } else {
        showAlert("Client gagal diedit");
      }
    } catch (error) {
      console.error(`User registration error: ${error}`);
      showAlert("Something went wrong please try again", "error");
    }
  };

  const handleExport = () => {
    console.log(clientsData);
    var wb = XLSX.utils.book_new(),
      ws = XLSX.utils.json_to_sheet(filteredClientsData);

    XLSX.utils.book_append_sheet(wb, ws, "MySheet1");

    XLSX.writeFile(wb, "client-export.xlsx");
  };

  useEffect(() => {
    setBreadcrumbs([
      { label: "Client Data", path: "/super-admin/super-client" },
    ]);

    fetch("/api/get-clients/")
      .then((res) => res.json())
      .then((data) => {
        setClientResponse(data);
      })
      .catch((error) => console.error(`error fetching clients${error}`));

    const ws = new WebSocket(wsURL);
    wsRef.current = ws;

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
            setClientResponse(data.payload);
            break;
          case "INITIAL_DATA":
            setClientResponse(data.payload);
            break;
          default:
            break;
        }
      } catch (error) {}
    };
  }, [setBreadcrumbs]);

  var clientsData: any = clientResponse?.data?.map((client: clientType) => ({
    id: client.id,
    clientName: client.clientName,
  }));

  const handleImport = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) {
      showAlert("Please select an excel file first", "warning");
      return;
    }

    const reader = new FileReader();
    reader.onload = async (event) => {
      const data = new Uint8Array(event.target?.result as ArrayBuffer);
      const workbook = XLSX.read(data, { type: "array" });

      const sheetName: any = workbook.SheetNames[0];
      const workSheet: any = workbook.Sheets[sheetName];
      const rows: any = XLSX.utils.sheet_to_json(workSheet);

      for (const row of rows) {
        const payload = {
          clientName: row["nama client"],
        };

        await fetch("/api/create-client", {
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

  const filteredClientsData = clientsData?.filter((client: clientType) => {
    if (!searchQuery) {
      return true;
    }

    const query = searchQuery.toLowerCase();
    return (
      client.id?.toString().includes(query) ||
      client.clientName?.toLowerCase().includes(query)
    );
  });

  if (!clientResponse) {
    return <div>Clients not found</div>;
  }

  return (
    <div>
      <UploadExcelModal
        excelRef={UploadExcelRef}
        handleImport={handleImport}
        fileState={file}
        setFileState={setFile}
      />

      <dialog
        ref={updateClientRef}
        id="Edit_Client_Modal"
        className="modal modal-bottom sm:modal-middle"
      >
        <form
          method="dialog"
          className="modal-backdrop"
          onClick={() => updateClientRef.current?.close()}
        />

        <div className="modal-box relative">
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <h3 className="font-bold text-lg">Update Client</h3>
            <button
              type="button"
              className="btn btn-sm btn-circle btn-ghost"
              onClick={() => updateClientRef.current?.close()}
            >
              ✕
            </button>
          </div>
          <form
            method="dialog"
            className="px-6 py-6 space-y-4"
            onSubmit={() => handleUpdate(selectedClient)}
          >
            <input
              type="text"
              placeholder="client Name"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className="input input-bordered w-full"
            />
            <div className="pt-4">
              <button className="btn btn-custom w-full" type="submit">
                Update Client
              </button>
            </div>
          </form>
        </div>
      </dialog>

      <TableData
        title="Clients"
        searchable
        onSearch={(query) => setSearchQuery(query)}
        onExport={handleExport}
        onImport={openExcelModal}
        data={filteredClientsData}
        columns={[
          { header: "Id", accessor: "id" },
          { header: "Client Name", accessor: "clientName" },
        ]}
        rowActions={(row) => (
          <>
            <button
              className="btn btn-outline btn-sm btn-info"
              onClick={() => editData(row.id, row.clientName)}
            >
              Edit <BiSolidEditAlt />
            </button>
            <button
              className="btn btn-outline btn-sm btn-error"
              onClick={() => handleDelete(row.id)}
            >
              Delete <HiTrash />
            </button>
          </>
        )}
      />
    </div>
  );
};

export default superClient;
