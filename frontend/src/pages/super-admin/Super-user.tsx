import TableData from "@/components/tables";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { useEffect, useRef, useState } from "react";
import { useAlert } from "../../components/alert";
import { useModal } from "@/components/Modal_alert";
import * as XLSX from "xlsx";
import type {
  clientType,
  positionType,
  responseType,
  userType,
} from "@/interfaces/interfaces";
import { AiTwotoneDelete } from "react-icons/ai";

const Superuser = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const [userResponse, setUserResponse] = useState<responseType>();
  const [searchQuery, setSearchQuery] = useState("");
  const wsRef = useRef<WebSocket | null>(null);

  const { showAlert } = useAlert();
  const { confirm } = useModal();

  const handleExport = () => {
    var wb = XLSX.utils.book_new(),
      ws = XLSX.utils.json_to_sheet(filteredUserArray);

    XLSX.utils.book_append_sheet(wb, ws, "MySheet1");

    XLSX.writeFile(wb, "user-data.xlsx");
  };

  const handleDelete = async (userId: number) => {
    const ok = await confirm({
      intent: "danger",
      title: "Delete User",
      message:
        "This user will be permanently deleted. This action cannot be undone.",
      confirmText: "Delete user",
      cancelText: "Cancel",
    });

    if (!ok) return;

    try {
      const response = await fetch(
        `http://localhost:3005/api/delete-user/${userId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );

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
    fetch("http://localhost:3005/api/get-users/")
      .then((res) => res.json())
      .then((data) => {
        setUserResponse(data);
      })
      .catch((error) => console.error(`error fetching users ${error}`));

    const ws = new WebSocket("ws://localhost:3005");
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
      <button
        className="btn btn-outline btn-sm btn-info"
        onClick={handleExport}
      >
        Export to Excel
      </button>
      <TableData
        title="User Online"
        searchable
        onSearch={(query) => setSearchQuery(query)}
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
              Delete <AiTwotoneDelete />
            </button>
          </>
        )}
      />
    </div>
  );
};

export default Superuser;
