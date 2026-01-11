import { m } from "framer-motion";
import { Columns } from "react-feather";

export const initialClient = { name: "" };

export const initialUser = {
  name: "",
  Email: "",
  role: "",
  userPosition: "",
  userClient: 0,
};

export const excelSchema = {
    name: {
      column: "Nama",
      type: String,
    },
    position:{
      Columns: "Jabatan",
      type:String,
    },
    client:{
      Columns: "Klien",
      type:String,
    },
    email: {
      column: "Alamat Email",
      type: String,
    },
    role: {
      column: "Role",
      type: String,
    },
  };

export const initialFile = [{ file: null }];

export const initialConditions: any = {
  firstCond: {
    aspekValues: "",
    operator: "",
    value: "",
    media: "",
    aspekValues2: "",
    operator2: "",
    value2: "",
  },
  secondCond: {
    aspekValues: "",
    operator: "",
    value: "",
    media: "",
    aspekValues2: "",
    operator2: "",
    value2: "",
  },
  thirdCond: {
    aspekValues: "",
    operator: "",
    value: "",
    media: "",
    aspekValues2: "",
    operator2: "",
    value2: "",
  },
  fourthCond: {
    aspekValues: "",
    operator: "",
    value: "",
    media: "",
    aspekValues2: "",
    operator2: "",
    value2: "",
  },
  fifthCond: {
    aspekValues: "",
    operator: "",
    value: "",
    media: "",
    aspekValues2: "",
    operator2: "",
    value2: "",
  },
  sixthCond: {
    aspekValues: "",
    operator: "",
    value: "",
    media: "",
    aspekValues2: "",
    operator2: "",
    value2: "",
  },
};
