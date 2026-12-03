import React, { useEffect, useRef, useState } from "react";
type ConditionType = "Disarankan" | "Dipertimbangkan" | "Tidak disarankan";

interface ConditionInputProps {
  title: string;
  condition: ConditionType;
  numCond: string;
  handleOnChange: (value: any, numCond: string, param: any) => void;
}

export default function ConditionInput({
  title,
  condition,
  numCond,
  handleOnChange,
}: ConditionInputProps) {
  const conditionStyles: Record<ConditionType, string> = {
    Disarankan: "card-ds",
    Dipertimbangkan: "card-di",
    "Tidak disarankan": "card-td",
  };

  const [mediaValue, setMediaValue] = useState("");

  return (
    <div
      className={`${conditionStyles[condition]} p-4 border border-green-200 rounded-xl space-y-2`}
    >
      <h3>
        {title} ({condition})
      </h3>
      <div className="flex item-center gap-2">
        <select
          defaultValue={""}
          className="select appearance-none"
          onChange={(event) =>
            handleOnChange(event.target.value, numCond, "aspekValues")
          }
        >
          <option hidden={true} key={"pilih"}>
            Pilih aspek
          </option>
          <option value={"kecerdasanUmum"} key={"kecerdasanUmum"}>
            Kecerdasan Umum
          </option>
          <option value={"dayaTangkap"} key={"dayaTangkap"}>
            Daya Tangkap
          </option>
          {[
            "G",
            "L",
            "I",
            "T",
            "V",
            "S",
            "R",
            "D",
            "C",
            "E",
            "N",
            "A",
            "P",
            "X",
            "B",
            "O",
            "Z",
            "K",
            "F",
            "W",
          ].map((aspect) => (
            <option value={aspect} key={aspect}>
              {" "}
              Aspek {aspect}
            </option>
          ))}
        </select>

        <select
          defaultValue={"test1"}
          className="select appearance-none"
          onChange={(event) =>
            handleOnChange(event.target.value, numCond, "operator")
          }
        >
          <option hidden={true} key={"asdadsa"}>
            Pilih operator
          </option>
          <option value={">"} key={">"}>
            lebih dari
          </option>
          <option value={">="} key={">="}>
            lebih dari atau sama dengan
          </option>
          <option value={"<"} key={"<"}>
            kurang dari
          </option>
          <option value={"<="} key={"<="}>
            kurang dari atau sama dengan
          </option>
          <option value={"=="} key={"=="}>
            sama dengan
          </option>
        </select>

        <select
          defaultValue={""}
          className="select appearance-none"
          onChange={(event) =>
            handleOnChange(event.target.value, numCond, "value")
          }
        >
          <option hidden={true}>Pilih nilai</option>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((score) => (
            <option value={`${score}`} key={score}>
              {score}
            </option>
          ))}
          <option value={"KU"}>angka standar kecerdasan umum</option>
        </select>
      </div>

      <select
        defaultValue={""}
        className="select appearance-none"
        onChange={(event) => {
          setMediaValue(event.target.value);
          handleOnChange(event.target.value, numCond, "media");
        }}
      >
        <option hidden={true} key={"thing"}>
          Pilih Thingy
        </option>
        <option value={" and "} key={"an"}>
          dan
        </option>
        <option value={" or "} key={"or"}>
          atau
        </option>
        <option value={""} key={"kosong"}>
          kosong
        </option>
      </select>

      {mediaValue !== "" ? (
        <div className="flex item-center gap-2">
          <select
            defaultValue={""}
            className="select appearance-none"
            onChange={(event) =>
              handleOnChange(event.target.value, numCond, "aspekValues2")
            }
          >
            <option hidden={true}>Pilih aspek</option>
            <option value={"kecerdasanUmum"}>Kecerdasan Umum</option>
            <option value={"dayaTangkap"}>Daya Tangkap</option>
            {[
              "G",
              "L",
              "I",
              "T",
              "V",
              "S",
              "R",
              "D",
              "C",
              "E",
              "N",
              "A",
              "P",
              "X",
              "B",
              "O",
              "Z",
              "K",
              "F",
              "W",
            ].map((aspect) => (
              <option value={aspect} key={aspect}>
                {" "}
                Aspek {aspect}
              </option>
            ))}
          </select>
          <select
            defaultValue={"test1"}
            className="select appearance-none"
            onChange={(event) =>
              handleOnChange(event.target.value, numCond, "operator2")
            }
          >
            <option hidden={true} key={"op"}>
              Pilih operator
            </option>
            <option value={">"} key={">"}>
              lebih dari
            </option>
            <option value={">="} key={">="}>
              lebih dari atau sama dengan
            </option>
            <option value={"<"} key={"<"}>
              kurang dari
            </option>
            <option value={"<="} key={"<="}>
              kurang dari atau sama dengan
            </option>
            <option value={"=="} key={"=="}>
              sama dengan
            </option>
          </select>
          <select
            defaultValue={""}
            className="select appearance-none"
            onChange={(event) =>
              handleOnChange(event.target.value, numCond, "value2")
            }
          >
            <option hidden={true}>Pilih nilai</option>
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((score) => (
              <option value={`${score}`} key={score}>
                {score}
              </option>
            ))}
            <option value={"DTStandard"}>angka standar daya tangkap</option>
          </select>
        </div>
      ) : null}
    </div>
  );
}
