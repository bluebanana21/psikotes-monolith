// delete this one
//
import { useEffect, useState } from "react";

interface responseType {
  success: string;
  message: string;
  results: [];
}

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

function Kostick() {
  const [response, setResponse] = useState<responseType>()

  useEffect(() => {
    fetch("http://localhost:3005/api/kostick-results/").then((res) => res.json()).then((data) => { setResponse(data); }).catch(error => console.error(`error fetching results: ${error}`))
  }, [])

  if (!response) return <div>Kostcik results not found</div>

  return (
    <div>
      {response.results.map((kostick: kostcikType) => {
        return (
          <div key={kostick.id}>
            <h1>userId: {kostick.userId}</h1>
            <h1>G = {kostick.G}</h1>
            <h1>L = {kostick.L}</h1>
            <h1>I = {kostick.I}</h1>
            <h1>T = {kostick.T}</h1>
            <h1>V = {kostick.V}</h1>
            <h1>S = {kostick.S}</h1>
            <h1>R = {kostick.R}</h1>
            <h1>D = {kostick.D}</h1>
            <h1>C = {kostick.C}</h1>
            <h1>E = {kostick.E}</h1>
            <h1>N = {kostick.N}</h1>
          </div>
        )
      })}
    </div>
  )
}

export default Kostick;
