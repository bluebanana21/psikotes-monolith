import { useEffect, useState } from "react";
import type Kostick from "./kostick";
interface kostcikType {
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
interface responseType {
  success: string;
  message: string;
  data: [];
}

function TableExport() {
  const [kostickR, setKostcikR] = useState<responseType>()
  const [userR, setUserR] = useState<responseType>()
  let kep, aktif, gaul, gayker, sifat, taat, arker = 0

  const userId = 1;

  useEffect(() => {
    fetch(`http://localhost:3005/api/kostick-user-results/${userId}`).then((res) => res.json()).then((data) => { setKostcikR(data); }).catch(error => console.error(`error fetching results: ${error}`))

    fetch(`http://localhost:3005/api/get-users/${userId}`).then((res) => res.json()).then((data) => { setUserR(data); }).catch(error => console.error(`error fetching results: ${error}`))

  }, [])

  console.log(kostickR)

  if (!kostickR || !userR) {
    return <div>Kostick results belonging to user {userId} not found</div>
  }

  kostickR.data.map((kostcik: kostcikType) => {
    kep = Math.round((kostcik.L + kostcik.P + kostcik.I) / 3)
    aktif = Math.round((kostcik.T + kostcik.V) / 2)
    gaul = Math.round((kostcik.X + kostcik.O + kostcik.B + kostcik.S) / 4)
    gayker = Math.round((kostcik.R + kostcik.D + kostcik.C) / 3)
    sifat = ((kostcik.Z + kostcik.K) - kostcik.E)
    taat = Math.round((kostcik.F + kostcik.W) / 2)
    arker = Math.round((kostcik.N + kostcik.G + kostcik.A) / 3)
  })

  return (

    <div>

      Hello
      kepemimpinan {kep}
      aktifitas {aktif}
      pergaulan {gaul}
      gaya kerja {gayker}
      sifat {sifat}
      ketaatan {taat}
      arah kerja {arker}
    </div>
  )
}

export default TableExport;
