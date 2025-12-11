import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

interface responseType {
  success: string;
  message: string;
  data: [positionType];
}

interface positionType {
  id: string;
  positionName: string;
  positionDesc: string;
  KUStandard: number;
  DTStandard: number;
  GStandard: number;
  LStandard: number;
  IStandard: number;
  TStandard: number;
  VStandard: number,
  SStandard: number,
  RStandard: number,
  DStandard: number,
  CStandard: number,
  EStandard: number,
  NStandard: number,
  AStandard: number,
  PStandard: number,
  XStandard: number,
  BStandard: number,
  OStandard: number,
  ZStandard: number,
  KStandard: number,
  FStandard: number,
  WStandard: number
}

const positionDetail = () => {

  const [positionResponse, setPositionResponse] = useState<responseType>()
  const { positionId } = useParams();

  useEffect(() => {
    console.log("bitches be crazy")
    fetch(`http://localhost:3005/api/get-position-detail/${positionId}`).then((res) => res.json()).then((data) => { setPositionResponse(data) })
  })

  if (!positionResponse) {
    return <div>Position not found</div>
  }

  console.log(positionResponse)

  var positionData: any = { ...positionResponse?.data }

  return (
    <div>
      <h3>position Name: {positionData.positionName}</h3>
      <p>position desc: {positionData.positionDesc}</p>
      <table className="table">
        {/* head */}
        <thead>
          <tr>
            <th>KU S</th>
            <th>DT S</th>
            <th>G S</th>
            <th>L S</th>
            <th>I S</th>
            <th>T S</th>
            <th>V S</th>
            <th>S S</th>
            <th>R S</th>
            <th>D S</th>
            <th>C S</th>
            <th>E S</th>
            <th>N S</th>
            <th>A S</th>
            <th>P S</th>
            <th>X S</th>
            <th>B S</th>
            <th>O S</th>
            <th>Z S</th>
            <th>K S</th>
            <th>F S</th>
            <th>W S</th>

          </tr>
        </thead>
        <tbody>
          {/* row 1 */}
          <tr>
            <td>{positionData.KUStandard}</td>
            <td>{positionData.DTStandard}</td>
            <td>{positionData.GStandard}</td>
            <td>{positionData.LStandard}</td>
            <td>{positionData.IStandard}</td>
            <td>{positionData.TStandard}</td>

            <td>{positionData.VStandard}</td>
            <td>{positionData.SStandard}</td>
            <td>{positionData.RStandard}</td>

            <td>{positionData.DStandard}</td>
            <td>{positionData.CStandard}</td>
            <td>{positionData.EStandard}</td>

            <td>{positionData.NStandard}</td>
            <td>{positionData.AStandard}</td>

            <td>{positionData.PStandard}</td>
            <td>{positionData.XStandard}</td>
            <td>{positionData.BStandard}</td>

            <td>{positionData.OStandard}</td>
            <td>{positionData.ZStandard}</td>
            <td>{positionData.KStandard}</td>
            <td>{positionData.FStandard}</td>
            <td>{positionData.WStandard}</td>

          </tr>
        </tbody>
      </table>

      <h1>{positionData.DS1}</h1>

      <h1>{positionData.DS2}</h1>

      <h1>{positionData.DI1}</h1>

      <h1>{positionData.DI2}</h1>

      <h1>{positionData.TD1}</h1>

      <h1>{positionData.TD2}</h1>

    </div>
  )
}

export default positionDetail;
