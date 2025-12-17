import { option } from "framer-motion/client";
import React, { useEffect, useRef, useState } from "react";
type ConditionType = 'Disarankan' | 'Dipertimbangkan' | 'Tidak disarankan';

interface ConditionInputProps {
  title: string;
  condition: ConditionType;
  numCond: string;
  handleOnChange: (value: any, numCond: string, param: any) => void;
}

export default function ConditionInput({ title, condition, numCond, handleOnChange }: ConditionInputProps) {

  const conditionStyles: Record<ConditionType, string> = {
    Disarankan: 'bg-green-50 border-green-200',
    Dipertimbangkan: 'bg-yellow-50 border-yellow-200',
    "Tidak disarankan": 'bg-red-50 border-red-200'
  };

  const [mediaValue, setMediaValue] = useState("")

  return (
    <div className={`${conditionStyles[condition]} p-4 border border-green-200 rounded-xl space-y-2`}>
      <h3>{title} ({condition})</h3>
      <div className="flex item-center gap-2">
        <select
          defaultValue={""}
          className="select appearance-none"
          onChange={(event) =>
            handleOnChange(
              event.target.value,
              numCond,
              "aspekValues"
            )
          }
        >
          <option hidden={true}>Pilih aspek</option>
          <option value={"userScores.kecerdasanUmum"}>
            Kecerdasan Umum
          </option>
          <option value={"userScores.dayaTangkap"}>
            Daya Tangkap
          </option>
          {['G', 'L', 'I', 'T', 'V', 'S', 'R', 'D', 'C', 'E', 'N', 'A', 'P', 'X', 'B', 'O', 'Z', 'K', 'F', 'W'].map(aspect => (
            <option value={"userScores." + aspect}> Aspek {aspect}</option>
          ))}
        </select>

        <select
          defaultValue={"test1"}
          className="select appearance-none"
          onChange={(event) =>
            handleOnChange(
              event.target.value,
              numCond,
              "operator"
            )
          }
        >
          <option hidden={true}>Pilih operator</option>
          <option value={">"}>lebih dari</option>
          <option value={">="}>lebih dari atau sama dengan</option>
          <option value={"<"}>kurang dari</option>
          <option value={"<="}>kurang dari atau sama dengan</option>
          <option value={"=="}>sama dengan</option>
        </select>

        <select
          defaultValue={""}
          className="select appearance-none"
          onChange={(event) =>
            handleOnChange(event.target.value, numCond, "value")
          }
        >
          <option hidden={true}>Pilih nilai</option>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(score => (
            <option value={`${score}`}>{score}</option>
          ))}
          <option value={"KU"}>angka standar kecerdasan umum</option>
        </select>
      </div>

      <select
        defaultValue={""}
        className="select appearance-none"
        onChange={(event) => {
          setMediaValue(event.target.value)
          handleOnChange(
            event.target.value,
            numCond,
            "media"
          )

        }}
      >
        <option hidden={true}>Pilih Thingy</option>
        <option value={" && "}>
          dan
        </option>
        <option value={" || "}>
          atau
        </option>
        <option value={""}>
          kosong
        </option>

      </select>

      {mediaValue !== "" ? (
        <div className="flex item-center gap-2">
          <select
            defaultValue={""}
            className="select appearance-none"
            onChange={(event) =>
              handleOnChange(
                event.target.value,
                numCond,
                "aspekValues2"
              )
            }
          >
            <option hidden={true}>Pilih aspek</option>
            <option value={"userScores.kecerdasanUmum"}>
              Kecerdasan Umum
            </option>
            <option value={"userScores.dayaTangkap"}>
              Daya Tangkap
            </option>
            {['G', 'L', 'I', 'T', 'V', 'S', 'R', 'D', 'C', 'E', 'N', 'A', 'P', 'X', 'B', 'O', 'Z', 'K', 'F', 'W'].map(aspect => (
              <option value={"userScores." + aspect}> Aspek {aspect}</option>
            ))}
          </select>
          <select
            defaultValue={"test1"}
            className="select appearance-none"
            onChange={(event) =>
              handleOnChange(
                event.target.value,
                numCond,
                "operator2"
              )
            }
          >
            <option hidden={true}>Pilih operator</option>
            <option value={">"}>lebih dari</option>
            <option value={">="}>lebih dari atau sama dengan</option>
            <option value={"<"}>kurang dari</option>
            <option value={"<="}>kurang dari atau sama dengan</option>
            <option value={"=="}>sama dengan</option>
          </select>
          <select
            defaultValue={""}
            className="select appearance-none"
            onChange={(event) =>
              handleOnChange(event.target.value, numCond, "value2")
            }
          >
            <option hidden={true}>Pilih nilai</option>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(score => (
              <option value={`${score}`}>{score}</option>
            ))}
            <option value={"DTStandard"}>
              angka standar daya tangkap
            </option>
          </select>
        </div>

      ) : (
        null
      )}

    </div>

  )
}
