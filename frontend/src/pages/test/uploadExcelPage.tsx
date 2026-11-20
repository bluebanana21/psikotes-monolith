// import type React from "react";
// import { useState } from "react";
// import {readSheet} from "read-excel-file/browser";

// function UploadExcelPage() {
//   const [file, setFile] = useState<File | null>(null);

//   const excelSchema = {
//     id: {
//       column: "No.",
//       type: Number,
//     },
//     name: {
//       column: "Nama",
//       type: String,
//     },
//     email: {
//       column: "Alamat Email",
//       type: String,
//     },
//   };

//   const readExcel = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (!file) {
//       throw new Error(`error reading file`);
//     }

//     const {objects, errors} = readSheet(file, { schema: excelSchema }).then((rows) => {
//       console.log(rows.rows);

//       rows.rows.map(async (userData) => {
//         const name = userData.name;
//         const email = userData.email;

//         const response = await fetch("/api/register", {
//           method: "POST",
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify({
//             name,
//             email,
//             role: "user",
//             clientId: 1,
//             positionId: 1,
//           }),
//         });
//       });

//       console.log(`successfully sent emails to all the different users`);
//     });
//   };

//   const handleChangeFile = (event: any) => {
//     const file = event.target.files[0];
//     setFile(file);
//   };

//   return (
//     <div>
//       <form onSubmit={readExcel}>
//         <input type="file" className="file-input" onChange={handleChangeFile} />
//         <input type="submit" />
//       </form>
//     </div>
//   );
// }

// export default UploadExcelPage;
