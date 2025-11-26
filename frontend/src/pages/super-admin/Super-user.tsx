import AdminLayout from "@/layout/AdminLayout";
import Chart from "@/components/chart";
import ChartWrapper from "@/components/chartwrapper";
import Breadcrums from "@/components/breadcrumbs";
import TableData from "@/components/tables";
import { div, span, use } from "framer-motion/client";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import { useEffect, useState } from "react";

interface responseType {
  success: string;
  message: string;
  data: [];
}
interface userType {
  id: number;
  name: string;
  email: string;
  DoB: string;
  PoB: string;
  role: string;
  status: string
}


const Superuser = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const [userResponse, setUserResponse] = useState<responseType>()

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

  const handleUpdate = () => { }

  useEffect(() => {
    setBreadcrumbs([
      { label: "User Data", path: "/super-admin/super-user" }
    ]);
    fetch("http://localhost:3005/api/get-users/").then((res) => res.json()).then((data) => { setUserResponse(data); }).catch(error => console.error(`error fetching users ${error}`))
  }, [setBreadcrumbs]);

  var userArray: any = userResponse?.data?.map((user: userType) => ({
    ...user, DoB: user.DoB ? new Date(user.DoB).toLocaleDateString('en-CA') : user.DoB,
  }));

  console.log(userArray)

  if (!userResponse) return <div>users not found</div>
  return (
    <TableData
      title="User Online"
      searchable
      onSearch={(v) => console.log("search:", v)}
      data={userArray}
      columns={[
        { header: "Id", accessor: "id" },
        { header: "Nama", accessor: "name" },
        { header: "E-mail", accessor: "email" },
        { header: "Date of birth", accessor: "DoB" },
        { header: "Place of birth", accessor: "PoB" },
        { header: "Role", accessor: "role" },
        { header: "waktu", accessor: "waktu" },
      ]}

      rowActions={(row) => (
        <>
          <button className="btn btn-outline btn-sm btn-info" >Edit</button>
          <button className="btn btn-outline btn-sm btn-error" onClick={() => handleDelete(row.id)}>Delete</button>
        </>
      )} />
  );
};

export default Superuser;
