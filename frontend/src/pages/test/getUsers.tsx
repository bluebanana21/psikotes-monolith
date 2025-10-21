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

function User() {
  const [response, setResponse] = useState<responseType>()


  useEffect(() => {
    fetch("http://localhost:3005/api/get-users/").then((res) => res.json()).then((data) => { setResponse(data); }).catch(error => console.error(`error fetching users ${error}`))
  }, [])

  if (!response) return <div>users not found</div>

  return (
    <div>
      {response?.data.map((user: userType) => {
        return (
          <div key={user.id}>
            <h1>{user.id}</h1>
            <h1>{user.name}</h1>
            <h1>{user.email}</h1>
            <h1>{user.DoB}</h1>
            <h1>{user.PoB}</h1>
            <h1>{user.role}</h1>
            <h1>{user.status}</h1>
          </div>
        )
      })}
    </div>
  )

}

export default User;
