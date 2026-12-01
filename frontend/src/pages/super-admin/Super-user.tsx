import TableData from "../../components/tables";
import { useBreadcrumb } from "../../context/breadcrumbContext";
import { useEffect, useRef, useState } from "react";
import { useAlert } from "../../components/alert";
import { useModal } from "../../components/modal/Modal_alert";
import * as XLSX from "xlsx";
import type { responseType, userType } from "@/interfaces/interfaces";
import { MdDelete } from "react-icons/md";
import { wsURL } from "../../types/sharedCode";
import UploadExcelModal from "../../components/excel_upload";
import { readSheet } from "read-excel-file/browser";
import { excelSchema } from "../../interfaces/inistialState";
import { useWebSocketData } from "../../types/useWebsocketData";

const Superuser = () => {
  const { setBreadcrumbs } = useBreadcrumb();

  const [searchQuery, setSearchQuery] = useState("");
  const UploadExcelRef = useRef<any>(null);
  const InviteRef = useRef<any>(null);
  const [file, setFile] = useState<File | null>(null);

  const [position, setPosition] = useState<responseType>();
  const [client, setClient] = useState<responseType>();

  const { showAlert } = useAlert();
  const { confirm } = useModal();

  const openExcelModal = () => {
    if (UploadExcelRef.current) {
      UploadExcelRef.current.close();
      setTimeout(() => UploadExcelRef.current?.showModal(), 0);
    }
  };

  const handleExport = () => {
    var wb = XLSX.utils.book_new(),
      ws = XLSX.utils.json_to_sheet(filteredUserArray);

    XLSX.utils.book_append_sheet(wb, ws, "MySheet1");

    XLSX.writeFile(wb, "user-data.xlsx");
  };

  const handleDelete = async (userId: number) => {
    const ok = await confirm({
      intent: "delete",
      title: "Delete User",
      message:
        "This user will be permanently deleted. This action cannot be undone.",
      confirmText: "Delete user",
      cancelText: "Cancel",
    });

    if (!ok) return;

    try {
      const response = await fetch(`/api/delete-user/${userId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (response.ok) {
        showAlert("User berhasil dihapus", "success");
      } else {
        showAlert("Gagal menghapus user", "error");
      }
    } catch (error) {
      showAlert("Gagal menghapus user", "error");
      console.error(`CANT DELETE USER: ${error}`);
    }
  };

  const { data: userResponse } = useWebSocketData<responseType>({
    fetchUrl: "/api/get-users/",
    wsUrl: wsURL,
    messageTypes: ["USERS_UPDATED", "INITIAL_DATA"],
  });

  useEffect(() => {
    setBreadcrumbs([{ label: "User Data", path: "/super-admin/super-user" }]);

    fetch(`/api/get-positions`)
      .then((res) => res.json())
      .then((data) => {
        setPosition(data);
      })
      .catch((error) => console.error(`error fetching positions ${error}`));

    fetch(`/api/get-clients`)
      .then((res) => res.json())
      .then((data) => {
        setClient(data);
      })
      .catch((error) => console.error(`error fetching clients ${error}`));
  }, [setBreadcrumbs]);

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

      let successCount = 0;
      let failed: string[] = [];

      for (const row of rows) {
        const positionData = position?.data.find(
          (position: any) =>
            position?.positionName?.trim().toLowerCase() ===
            row["Jabatan"].trim().toLowerCase(),
        );
        const positionId = positionData.id;

        const clientData = client?.data.find(
          (client: any) =>
            client.clientName.trim().toLowerCase() ===
            row["Klien"].trim().toLowerCase(),
        );
        const clientId = clientData.id;

        console.log("positionThings", positionId);

        const payload = {
          clientId: clientId,
          positionId: positionId,
          name: row["Nama"],
          email: row["Alamat Email"],
          role: row["Role"],
          assignedModules: row["Quiz"].split(","),
        };

        console.log("payload: ", payload);

        const resp = await fetch("/api/register", {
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
          failed.push(row["Alamat Email"]);
        }
      }

      if (failed.length === 0) {
        showAlert("Semua email berhasil terkirim", "success");
      } else if (successCount === 0) {
        showAlert("Tidak ada email yang terkirim", "error");
      } else {
        showAlert("beberapa email gagal terkirim", "warning");
      }
    };
    reader.readAsArrayBuffer(file);

    UploadExcelRef.current.close();
    setFile(null);
    showAlert("success", "success");
  };

  var userArray: any = userResponse?.data?.map((user: userType) => ({
    ...user,
    DoB: user.DoB ? new Date(user.DoB).toLocaleDateString("CA-en") : user.DoB,
  }));

  const filteredUserArray = userArray?.filter((user: userType) => {
    if (!searchQuery) {
      return true;
    }

    const query = searchQuery.toLowerCase();

    return (
      user.name?.toLowerCase().includes(query) ||
      user.email?.toLowerCase().includes(query) ||
      user.role?.toLowerCase().includes(query) ||
      user.DoB?.toLowerCase().includes(query) ||
      user.status?.toLowerCase().includes(query)
    );
  });

  console.log(userArray);

  if (!userResponse) return <div>users not found</div>;
  return (
    <div>
      <UploadExcelModal
        excelRef={UploadExcelRef}
        fileState={file}
        setFileState={setFile}
        handleImport={handleImport}
      />

      <TableData
        title="User Online"
        searchable
        onSearch={(query) => setSearchQuery(query)}
        onExport={handleExport}
        onImport={openExcelModal}
        data={filteredUserArray}
        columns={[
          { header: "Id", accessor: "id" },
          { header: "Nama", accessor: "name" },
          { header: "E-mail", accessor: "email" },
          { header: "Date of birth", accessor: "DoB" },
          { header: "Place of birth", accessor: "PoB" },
          { header: "Role", accessor: "role" },
          {
            header: "Status",
            accessor: "status",
            render: (row) => (
              <span
                className={`badge ${
                  row.status === "verified" ? "badge-success" : "badge-error"
                }`}
              >
                {row.status}
              </span>
            ),
          },
        ]}
        rowActions={(row) => (
          <>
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

export default Superuser;
