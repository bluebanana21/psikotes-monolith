import TableData from "@/components/tables";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { useEffect, useRef, useState } from "react";
import { useAlert } from "../../components/alert";
import { stringify } from "querystring";
import { type } from "os";
import type { clientType, positionType, responseType, userType } from "@/interfaces/interfaces";

type DateFilter = 'all' | 'week' | 'month' | '3months' | '6months';

const Superuser = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const updateUserRef = useRef<any>(null)
  const [userResponse, setUserResponse] = useState<responseType>()
  const [position, setPosition] = useState<responseType>();
  const [client, setClient] = useState<responseType>();
  const [selectedUser, setSelectedUser] = useState(0)
  const [newEmail, setNewEmail] = useState("");
  const [newClient, setNewClient] = useState(0);
  const [newPosition, setNewPosition] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [dateFilter, setDateFilter] = useState<DateFilter>('all');
  const wsRef = useRef<WebSocket | null>(null);

  const filterDataByDate = (data: any[], filter: DateFilter) => {
    if (filter === 'all') return data;

    const now = new Date();
    const filterDate = new Date();

    switch (filter) {
      case 'week':
        filterDate.setDate(now.getDate() - 7);
        break;
      case 'month':
        filterDate.setMonth(now.getMonth() - 1);
        break;
      case '3months':
        filterDate.setMonth(now.getMonth() - 3);
        break;
      case '6months':
        filterDate.setMonth(now.getMonth() - 6);
        break;
    }

    return data.filter((item: any) => {
      const itemDate = new Date(item.testDate);
      return itemDate >= filterDate;
    });
  };

  const openUpdateUserModal = (userId: number) => { setSelectedUser(userId); updateUserRef.current?.showModal(); };
  const { showAlert } = useAlert();


  const handleDelete = async (userId: number) => {
    try {
      console.log("delete this shit")
      const response = await fetch(`http://localhost:3005/api/delete-user/${userId}`, {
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
      const response = await fetch(`http://localhost:3005/api/update-user/${userId}`, {
        method: "PATCH",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: newEmail, clientId: newClient, positionId: newPosition })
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
    setBreadcrumbs([
      { label: "User Data", path: "/super-admin/super-user" }
    ]);
    fetch("http://localhost:3005/api/get-users/").then((res) => res.json()).then((data) => { setUserResponse(data); }).catch(error => console.error(`error fetching users ${error}`));
    fetch(`http://localhost:3005/api/get-positions`)
      .then((res) => res.json())
      .then((data) => {
        setPosition(data);
      })
    fetch(`http://localhost:3005/api/get-clients`)
      .then((res) => res.json())
      .then((data) => {
        setClient(data);
      })
      .catch((error) => console.error(`error fetching positions ${error}`));

    const ws = new WebSocket("ws://localhost:3005");
    wsRef.current = ws

    ws.onopen = () => {
      console.log("Websocket connecto to user table");
      ws.send(JSON.stringify({ type: "GET_INITIAL_DATA" }));
    }

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        switch (data.type) {
          case "USERS_UPDATED":
            console.log("useers updated");
            setUserResponse(data.payload)
            break;
          case "INITIAL_DATA":
            setUserResponse(data.payload);
            break;
          default:
            break;
        }
      } catch (error) {

      }
    }
  }, [setBreadcrumbs]);

  var userArray: any = userResponse?.data?.map((user: userType) => ({
    ...user, DoB: user.DoB ? new Date(user.DoB).toLocaleDateString('en-CA') : user.DoB,
  }));

  const filteredUserArray = userArray?.filter((user: userType) => {
    if (!searchQuery) {
      return true;
    }

    const query = searchQuery.toLowerCase()

    return (
      user.name?.toLowerCase().includes(query) || user.email?.toLowerCase().includes(query) || user.role?.toLowerCase().includes(query) || user.DoB?.toLowerCase().includes(query)
    )
  })

  console.log(userArray)

  if (!userResponse) return <div>users not found</div>
  return (
    <div>
      <dialog
        ref={updateUserRef}
        id="Invite_Modal"
        className="modal modal-bottom sm:modal-middle z-44"

      >
        <div className="modal-box relative">
          <form method="dialog"
            className="space-y-4 p-4"
            onSubmit={() => handleUpdate(selectedUser)}
          >
            <input
              type="email"
              placeholder="user email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
            />
            <select value={newClient}
              onChange={(e) => setNewClient(Number(e.target.value))}
              className="select appearance-none"
            >
              <div>
                <option hidden={true}> select client</option>
                {client?.data.map((client: clientType) => {
                  return (
                    <option key={client.id} value={client.id}>
                      {client.clientName}
                    </option>
                  );
                })}
              </div>
            </select >
            <select
              defaultValue={"HR"}
              className="select appearance-none"
              onChange={(event) => setNewPosition(Number(event.target.value))}
              value={newPosition}
            >
              <div>
                <option hidden={true}>Select Position</option>
                {
                  position?.data?.map((position: positionType) => {
                    return (
                      <option key={position.id} value={position.id}>
                        {position.positionName}
                      </option>
                    );
                  })}
              </div>
            </select>
            <button className="btn-primary" type="submit">
              Update User
            </button>
          </form>

        </div>
      </dialog>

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
        ]}

        rowActions={(row) => (
          <>

            <button className="btn btn-outline btn-sm btn-info" onClick={() => openUpdateUserModal(row.id)}>Edit</button>
            <button className="btn btn-outline btn-sm btn-error" onClick={() => handleDelete(row.id)}>Delete</button>
          </>
        )} />
    </div>

  );
};

export default Superuser;
