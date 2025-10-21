import { useEffect, useState } from "react";
interface responseType {
  success: string;
  message: string;
  data: [];
}
interface CIFTResults {
  id: number;
  resultId: number;
  jumlahBenar: number;
  description: string;
  IQScore: number;
  scale: number;
}

function CIFT() {
  const [response, setResponse] = useState<responseType>()


  useEffect(() => {
    fetch("http://localhost:3005/api/CIFT-reviews/").then((res) => res.json()).then((data) => { setResponse(data); }).catch(error => console.error(`error fetching cifts ${error}`))
  }, [])

  if (!response) return <div>cifts not found</div>

  return (
    <div>
      {response?.data.map((cift: CIFTResults) => {
        return (
          <div key={cift.id}>
            <h1>{cift.resultId}</h1>
            <h1>{cift.jumlahBenar}</h1>
            <h1>{cift.description}</h1>
            <h1>{cift.IQScore}</h1>
            <h1>{cift.scale}</h1>
          </div>
        )
      })}
    </div>
  )

}

export default CIFT;
