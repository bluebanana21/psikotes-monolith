export interface responseType {
  success: string;
  message: string;
  data: any;
}

export interface clientType {
  id: number;
  clientName: string;
}

export interface userType {
  id: number;
  name: string;
  email: string;
  DoB: string;
  PoB: string;
  role: string;
  status: string;
}

export interface positionType {
  id: string;
  positionName: string;
  positionRole: string;
  positionDesc: string;
  KUStandard: number;
  DTStandard: number;
  GStandard: number;
  LStandard: number;
  IStandard: number;
  TStandard: number;
  VStandard: number;
  SStandard: number;
  RStandard: number;
  DStandard: number;
  CStandard: number;
  EStandard: number;
  NStandard: number;
  AStandard: number;
  PStandard: number;
  XStandard: number;
  BStandard: number;
  OStandard: number;
  ZStandard: number;
  KStandard: number;
  FStandard: number;
  WStandard: number;
}

export interface kostickType {
  id: number;
  userId: number;
  G: number;
  L: number;
  I: number;
  T: number;
  V: number;
  S: number;
  R: number;
  D: number;
  C: number;
  E: number;
  N: number;
  A: number;
  P: number;
  X: number;
  B: number;
  O: number;
  Z: number;
  K: number;
  F: number;
  W: number;
}

interface fuck {
  id: number;
  name: string;
  email: string;
  password: string;
  jenisKelamin: string;
  education: string;
  DoB: Date;
  PoB: string;
  role: string;
  status: string;
  userId: number;
  G: number;
  L: number;
  I: number;
  T: number;
  V: number;
  S: number;
  R: number;
  D: number;
  C: number;
  E: number;
  N: number;
  A: number;
  P: number;
  X: number;
  B: number;
  O: number;
  Z: number;
  K: number;
  F: number;
  W: number;
  resultId: number;
  testDate: Date;
  jumlahBenar: number;
  description: string;
  IQscore: number;
  scale: number;
}

export interface modulType {
  id: number;
  title: string;
  description: string;
  tujuanAssessment: string;
  elemOfMeasurement: string;
  measuredCapabilities: string;
  waktuPengerjaan: number;
  jumlahSoal: number;
  quizId: number;
}
