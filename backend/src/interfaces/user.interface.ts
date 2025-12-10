export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  jenisKelamin: string;
  education: string;
  clientId: number;
  positionId: number;
  DoB: string;
  PoB: string;
  role: string;
  status: string;
}

export interface PositionRules {
  position: string;
  role: string;
  desc: string;
  KU: number;
  DT: number;
  GS: number;
  LS: number;
  IS: number;
  TS: number;
  VS: number;
  SS: number;
  RS: number;
  DS: number;
  CS: number;
  ES: number;
  NS: number;
  AS: number;
  PS: number;
  XS: number;
  BS: number;
  OS: number;
  ZS: number;
  KS: number;
  FS: number;
  WS: number;
}

export interface positionConditions {
  positionId: number;
  DS1: string;
  DS2: String;
  DI1: string;
  DI2: String;
  TD1: string;
  TD2: String;
}
