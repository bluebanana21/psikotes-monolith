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

  useEffect(() => {
    setBreadcrumbs([
      { label: "User Data", path: "/super-admin/super-user" }
    ]);
    fetch("http://localhost:3005/api/get-users/").then((res) => res.json()).then((data) => { setUserResponse(data); }).catch(error => console.error(`error fetching users ${error}`))
  }, [setBreadcrumbs]);

  var userArray: any = userResponse?.data?.map((user: userType) => ({
    ...user, DoB: user.DoB ? new Date(user.DoB).toLocaleDateString('en-CA') : user.DoB
  }));

  console.log(userArray)

  const UserData = [
    { id: 1, name: "Yua", status: "online", waktu: "10:30" },
    { id: 2, name: "Raditya", status: "offline", waktu: "09:00" },
  ];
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

        { header: "waktu", accessor: "waktu" }
      ]} />
  );
};

export default Superuser;
