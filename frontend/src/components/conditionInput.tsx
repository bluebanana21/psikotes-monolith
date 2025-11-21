import React, { useEffect, useRef, useState } from "react";
type ConditionType = 'disarankan' | 'dipertimbangkan' | 'tidakDisarankan';


interface ConditionInputProps {
  title: string;
  condition: ConditionType;
  numCond: string;
  handleOnChange: (value: any, numCond: string, param: any) => void;
}

export default function ConditionInput({ title, condition, numCond, handleOnChange }: ConditionInputProps) {

  const conditionStyles: Record<ConditionType, string> = {
    disarankan: 'bg-green-50 border-green-200',
    dipertimbangkan: 'bg-yellow-50 border-yellow-200',
    tidakDisarankan: 'bg-red-50 border-red-200'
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
          <option value={"userScores.G"}>Aspek G</option>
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
          <option value={"2"}>2</option>
          <option value={"3"}>3</option>
          <option value={"4"}>4</option>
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
            <option value={"userScores.G"}>Aspek G</option>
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
          </select>
          <select
            defaultValue={""}
            className="select appearance-none"
            onChange={(event) =>
              handleOnChange(event.target.value, numCond, "value2")
            }
          >
            <option hidden={true}>Pilih nilai</option>
            <option value={"2"}>2</option>
            <option value={"3"}>3</option>
            <option value={"4"}>4</option>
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
