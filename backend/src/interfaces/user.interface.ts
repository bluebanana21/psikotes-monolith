export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  DoB: string;
  PoB: string;
  role: string;
  status: string;
}

export interface PositionRules {
  position: string;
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
