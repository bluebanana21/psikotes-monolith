import TableData from "../../components/tables";
import { useBreadcrumb } from "../../context/breadcrumbContext";
import { useEffect, useRef, useState } from "react";
import { useAlert } from "../../components/alert";
import { useModal } from "../../components/modal/Modal_alert";
import * as XLSX from "xlsx";
import type {
  clientType,
  positionType,
  responseType,
  userType,
} from "@/interfaces/interfaces";
import { AiTwotoneDelete } from "react-icons/ai";
import { MdDelete } from "react-icons/md";
import { wsURL } from "../../types/sharedCode";
import UploadExcelModal from "../../components/excel_upload";
import readXlsxFile from "read-excel-file";
import { excelSchema } from "../../interfaces/inistialState";

const Superuser = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const [userResponse, setUserResponse] = useState<responseType>();
  const [searchQuery, setSearchQuery] = useState("");
  const wsRef = useRef<WebSocket | null>(null);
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

  useEffect(() => {
    setBreadcrumbs([{ label: "User Data", path: "/super-admin/super-user" }]);
    fetch("/api/get-users/")
      .then((res) => res.json())
      .then((data) => {
        setUserResponse(data);
      })
      .catch((error) => console.error(`error fetching users ${error}`));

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

    const ws = new WebSocket(wsURL);
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("Websocket connecto to user table");
      ws.send(JSON.stringify({ type: "GET_INITIAL_DATA" }));
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        switch (data.type) {
          case "USERS_UPDATED":
            console.log("useers updated");
            setUserResponse(data.payload);
            break;
          case "INITIAL_DATA":
            setUserResponse(data.payload);
            break;
          default:
            break;
        }
      } catch (error) {}
    };
  }, [setBreadcrumbs]);

  const handleImport = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!file) {
      showAlert("Please select an excel file first", "warning");
      return;
    }

    // setUploadProgress(0);

    try {
      const rows = await readXlsxFile(file, { schema: excelSchema });
      const data = rows.rows;
      const total = data.length;

      for (let i = 0; i < total; i++) {
        const userData = data[i];

        const userClient = client?.data.find(
          ({ clientName }) =>
            clientName.trim().toLowerCase() ===
            userData?.client.trim().toLowerCase(),
        );

        const userPosition = position?.data.find(
          ({ positionName }) =>
            positionName.trim().toLowerCase() ===
            userData?.position.trim().toLowerCase(),
        );

        if (!userClient || !userPosition) {
          throw new Error("Undefined position or client");
        }

        console.log("name is ", userData?.name);
        console.log("EMAIL is ", userData?.email);
        console.log("client is ", userClient.id);
        console.log("position is ", userPosition.id);
        console.log("role is ", userData?.role);

        const response = await fetch("/api/register", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: userData?.name,
            email: userData?.email,
            role: userData?.role,
            clientId: userClient.id,
            positionId: userPosition.id,
          }),
        });

        if (!response.ok) {
          showAlert(
            `Error occured ${response.status} ${response.statusText}`,
            "error",
            InviteRef.current!,
          );
          return;
        }
      }

      showAlert("Successfully sent emails to users", "success");
      UploadExcelRef.current?.close();
    } catch (error) {
      console.error(`User registration error: ${error}`);
      showAlert("Something went wrong please try again", "error");
    }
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
