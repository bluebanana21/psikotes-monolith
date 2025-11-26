import readXlsxFile from "read-excel-file/node";

function readExcel(excelFile: any) {
  const excelSchema = {
    id: {
      column: "No.",
      type: Number,
    },
    name: {
      column: "Nama",
      type: String,
    },
    email: {
      column: "Alamat Email",
      type: String,
    },
  };

  readXlsxFile(excelFile, { schema: excelSchema }).then((rows) => {
    console.log(rows);
  });
}

export default readExcel;
