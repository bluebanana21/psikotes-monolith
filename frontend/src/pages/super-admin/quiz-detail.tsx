import { useBreadcrumb } from "../../context/breadcrumbContext";
import type { modulType, responseType } from "../../interfaces/interfaces";
import { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import ModulDeskripsiLayout from "../../layout/ModulDeskripsiLayout";
import type { CSSProperties } from "react";
import { useAlert } from "../../components/alert";
import { useModal } from "../../components/modal/Modal_alert";
import DOMPurify from "dompurify";
import Editor from "react-simple-wysiwyg";
import { GrEdit } from "react-icons/gr";
import { FaArrowRightLong } from "react-icons/fa6";
import { BiSolidEditAlt } from "react-icons/bi";

const quizDetail = () => {
  const { setBreadcrumbs } = useBreadcrumb();
  const [modulResponse, setModulResponse] = useState<responseType>();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [tujuanAssessment, setTujuanAssessment] = useState("");
  const [elemOfMeasurement, setElemOfMeasurement] = useState("");
  const [measuredCapabilities, setMeasuredCapabilities] = useState("");
  const [waktuPengerjaan, setWaktuPengerjaan] = useState(0);
  const [jumlahSoal, setJumlahSoal] = useState(0);
  const { modulId } = useParams();
  const updateModulRef = useRef<any>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const navigate = useNavigate();

  const buttonStyle: CSSProperties = {
    "--btn-text": "#ffb703",
    "--btn-text-hover": "#fff9e6",
    "--btn-icon": "#7645FF",
    "--btn-icon-hover": "#ffb703",
    "--btn-bg": "#ffb703",
    "--btn-bg-hover": "#7645FF",
  } as CSSProperties;

  const openUpdateModulModal = () => {
    setTitle(modulData.title);
    setDesc(modulData.description);
    setTujuanAssessment(modulData.tujuanAssessment);
    setElemOfMeasurement(modulData.elemOfMeasurement);
    setMeasuredCapabilities(modulData.measuredCapabilities);
    setWaktuPengerjaan(modulData.waktuPengerjaan);
    setJumlahSoal(modulData.jumlahSoal);
    updateModulRef?.current?.showModal();
  };

  const { showAlert } = useAlert();
  const { confirm } = useModal();

  useEffect(() => {
    setBreadcrumbs([
      { label: "quiz", path: "/super-admin/super-quiz" },
      {
        label: `Quiz-detail/${modulId}`,
        path: "/super-admin/modul/",
      },
    ]);

    fetch(`http://localhost:3005/api/get-module/${modulId}`)
      .then((res) => res.json())
      .then((data) => {
        setModulResponse(data);
      })
      .catch((error) => console.error(`error fetching clients${error}`));

    const ws = new WebSocket("ws://localhost:3005");
    wsRef.current = ws;

    ws.onopen = () => {
      console.log("Websocket connecto to user table");
      ws.send(JSON.stringify({ type: "GET_INITIAL_DATA" }));
    };

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        switch (data.type) {
          case "MODULE_UPDATED":
            console.log("useers updated");
            setModulResponse(data.payload);
            break;
          case "INITIAL_DATA":
            setModulResponse(data.payload);
            break;
          default:
            break;
        }
      } catch (error) {}
    };
  }, [setBreadcrumbs, modulId]);

  if (!modulId) {
    return <>No data found</>;
  }

  if (!modulResponse) {
    return <>No data found</>;
  }

  const modulData: modulType = { ...modulResponse?.data };

  if (!modulData) {
    return <>No data found</>;
  }

  const editData = () => {
    openUpdateModulModal();
    console.log("test");
  };

  const updateData = async () => {
    updateModulRef.current?.close();
    const ok = await confirm({
      intent: "info",
      title: "Update modul data",
      message: "This data will be updated. Are you sure?",
      confirmText: "Update modul",
      cancelText: "Cancel",
    });

    if (!ok) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:3005/api/update-module/${modulId}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title,
            desc,
            tujuanAssessment,
            elemOfMeasurement,
            measuredCapabilities,
            waktuPengerjaan,
            jumlahSoal,
          }),
        },
      );
      if (response.ok) {
        showAlert("quiz berhasil di updated", "success");
      } else {
        showAlert("quiz gagl di update", "error");
      }
    } catch (error) {
      console.error(`update error: ${error}`);
      showAlert("something went wrong", "error");
    }
  };

  return (
    <>
      <dialog
        ref={updateModulRef}
        id="Update_Modal_Modal"
        className="modal modal-bottom sm:modal-middle z-44"
      >
        <div className="modal-box relative">
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <h3 className="font-bold text-lg">Update Module</h3>
            <button
              onClick={() => updateModulRef.current?.close()}
              className="btn btn-sm btn-ghost"
            >
              ✕
            </button>
          </div>

          <form
            method="dialog"
            className="space-y-8 px-6 py-4 max-h-[70vh] overflow-y-auto"
            onSubmit={(e) => {
              e.preventDefault();
              updateData();
            }}
          >
            <div className="space-y-4">
              <h4 className="font-medium opacity-70 border-b border-dashed pb-2">
                Basic Information
              </h4>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Judul quiz</legend>
                <input
                  type="text"
                  placeholder="judul modul"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="input input-bordered w-full"
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Deskripsi</legend>
                <textarea
                  placeholder="modul descirption"
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  rows={4}
                  className="textarea textarea-bordered w-full"
                />
              </fieldset>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium opacity-70 border-b border-dashed pb-2">
                Assessment Content
              </h4>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Tujuan Assesment</legend>
                <Editor
                  value={tujuanAssessment}
                  onChange={(e) => setTujuanAssessment(e.target.value)}
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Elemen Pengukuran</legend>
                <Editor
                  value={elemOfMeasurement}
                  onChange={(e) => setElemOfMeasurement(e.target.value)}
                />
              </fieldset>
              <fieldset className="fieldset">
                <legend className="fieldset-legend">
                  Kapabilitas yang diukur
                </legend>
                <Editor
                  value={measuredCapabilities}
                  onChange={(e) => setMeasuredCapabilities(e.target.value)}
                />
              </fieldset>
            </div>

            <div className="space-y-4">
              <h4 className="font-medium opacity-70 border-b border-dashed pb-2">
                Configuration
              </h4>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">
                  Waktu Pengerjaan (menit)
                </legend>
                <input
                  type="number"
                  placeholder="modul descirption"
                  value={waktuPengerjaan}
                  onChange={(e) => setWaktuPengerjaan(Number(e.target.value))}
                  className="input input-bordered w-full"
                />
              </fieldset>

              <fieldset className="fieldset">
                <legend className="fieldset-legend">Jumlah Soal</legend>
                <input
                  type="number"
                  placeholder="modul descirption"
                  value={jumlahSoal}
                  onChange={(e) => setJumlahSoal(Number(e.target.value))}
                  className="input input-bordered w-full"
                />
              </fieldset>
            </div>

            <button className="btn btn-custom w-full" type="submit">
              Update
            </button>
          </form>
        </div>
      </dialog>

      <div className="px-6 md:px-20 py-10">
        <div id="header" className="text-center mb-8">
          <h1 className="text-3xl font-bold">{modulData.title}</h1>
        </div>

        <ModulDeskripsiLayout
          leftContent={
            <>
              <div className="card bg-base-100 rounded-xl shadow-sm p-6 gap-2">
                <h2 className="card-title text-lg font-semibold">
                  Tujuan Assesment
                </h2>

                {
                  <div
                    className="module prose prose-sm max-w-none leading-relaxed text-base-content"
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(modulData.tujuanAssessment),
                    }}
                  />
                }
              </div>

              <div className="card bg-base-100 rounded-xl shadow-sm p-6 gap-2">
                <h2 className="card-title text-lg font-semibold">
                  Element of Measurement
                </h2>
                {
                  <div
                    className="module"
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(modulData.elemOfMeasurement),
                    }}
                  />
                }
              </div>

              <div className="card bg-base-100 rounded-xl shadow-sm p-6 gap-1">
                <h2 className="card-title text-lg font-semibold">
                  Measured Capabilites
                </h2>

                {
                  <div
                    className="module"
                    dangerouslySetInnerHTML={{
                      __html: DOMPurify.sanitize(
                        modulData.measuredCapabilities,
                      ),
                    }}
                  />
                }
              </div>
            </>
          }
          rightContent={
            <>
              <div className="card bg-base-100 rounded-xl shadow-sm p-6 space-y-4">
                <h2 className="card-title text-lg font-semibold">
                  {modulData.title}
                </h2>

                <p className="text-sm text-base-content leading-relaxed">
                  {modulData.description}
                </p>

                <div className="flex flex-col text-sm gap-2">
                  <div className="flex items-center gap-2">
                    <img
                      width="20"
                      height="20"
                      src="https://img.icons8.com/color/48/story-time.png"
                      alt="story-time"
                    />{" "}
                    <span>
                      Waktu pengerjaan: {modulData?.waktuPengerjaan} menit
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <img
                      width="20"
                      height="20"
                      src="https://img.icons8.com/dusk/64/chart.png"
                      alt="chart"
                    />{" "}
                    <span>Jumlah soal: {modulData?.jumlahSoal}</span>
                  </div>
                </div>
              </div>

              <button
                className="btn btn-custom w-full"
                onClick={() => editData()}
              >
                Edit quiz deskripsi <BiSolidEditAlt />
              </button>
              <button
                className="btn btn-custom-animated right w-full"
                style={buttonStyle}
                onClick={() => navigate(`quizInstructions/${modulData.quizId}`)}
              >
                <FaArrowRightLong className="arr-2" />
                <span className="text arr-2">View Quiz instruksi</span>
                <span className="circle"></span>
                <BiSolidEditAlt className="arr-1" />
              </button>
            </>
          }
        />
      </div>
    </>
  );
};

export default quizDetail;
