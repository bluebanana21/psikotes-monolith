import { useBreadcrumb } from "@/context/breadcrumbContext";
import type { modulType, responseType } from "@/interfaces/interfaces";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import ModulDeskripsiLayout from "@/layout/ModulDeskripsiLayout";
import { LiaChartBar, LiaClock, LiaSuitcaseSolid } from "react-icons/lia";
import { useAlert } from "@/components/alert";
import { useModal } from "@/components/Modal_alert";
import DOMPurify from "dompurify";
import Editor from "react-simple-wysiwyg";

const modulDetail = () => {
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
      { label: "Position Data", path: "/super-admin/modul/pp" },
      {
        label: `Posision-detail/${modulId}`,
        path: "/super-admin/modul/pp",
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
        }
      );
      if (response.ok) {
        showAlert("Modul berhasil di updated", "success");
      } else {
        showAlert("Modul gagl di update", "error");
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
        id="Invite_Modal"
        className="modal modal-bottom sm:modal-middle z-44"
      >
        <input type="checkbox" id="my_modal_1" className="modal-toggle" />
        <div className="modal-box relative">
          <h3 className="font-bold text-lg">Update Title</h3>
          <form
            method="dialog"
            className="space-y-4 p-4"
            onSubmit={() => console.log("test")}
          >
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Judul modul</legend>
              <input
                type="text"
                placeholder="judul modul"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="input input-bordered w-full"
              />
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">Judul modul</legend>
              <textarea
                placeholder="modul descirption"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                rows={6}
                className="textarea textarea-bordered w-full"
              />
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">Judul modul</legend>
              <Editor
                value={tujuanAssessment}
                onChange={(e) => setTujuanAssessment(e.target.value)}
              />
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">Judul modul</legend>
              <Editor
                value={elemOfMeasurement}
                onChange={(e) => setElemOfMeasurement(e.target.value)}
              />
            </fieldset>
            <fieldset className="fieldset">
              <legend className="fieldset-legend">Judul modul</legend>
              <Editor
                value={measuredCapabilities}
                onChange={(e) => setMeasuredCapabilities(e.target.value)}
              />
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">Judul modul</legend>
              <input
                type="number"
                placeholder="modul descirption"
                value={waktuPengerjaan}
                onChange={(e) => setWaktuPengerjaan(Number(e.target.value))}
                className="input input-bordered w-full"
              />
            </fieldset>

            <fieldset className="fieldset">
              <legend className="fieldset-legend">Judul modul</legend>
              <input
                type="number"
                placeholder="modul descirption"
                value={jumlahSoal}
                onChange={(e) => setJumlahSoal(Number(e.target.value))}
                className="input input-bordered w-full"
              />
            </fieldset>

            <button
              className="btn btn-custom"
              type="submit"
              onClick={updateData}
            >
              Update
            </button>
          </form>
        </div>
      </dialog>

      <div className="px-6 md:px-20 py-10">
        <div id="header" className="text-center mb-8">
          <h1 className="text-3xl font-bold">
            Deskripsi Modul {modulData.title}
          </h1>
          <button
            className="btn btn-primary mt-4 w-1/4"
            onClick={() => editData()}
          >
            Edit data
          </button>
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
                    className="module"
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
                <ul className="list-disc list-inside text-sm text-base-content space-y-1">
                  {
                    <div
                      className="module"
                      dangerouslySetInnerHTML={{
                        __html: DOMPurify.sanitize(
                          modulData.measuredCapabilities
                        ),
                      }}
                    />
                  }
                </ul>
              </div>
            </>
          }
          rightContent={
            <>
              <div className="card bg-base-100 rounded-xl shadow-sm p-6">
                <h2 className="card-title text-lg font-semibold">
                  {modulData.title}
                </h2>
                <div className="flex flex-col text-sm text-base-content p-1 space-y-2">
                  <span className="flex items-center gap-2">
                    {modulData.description}
                  </span>
                  <span className="flex items-center gap-2">
                    <LiaChartBar size="24" /> waktu pengerjaan:{" "}
                    {modulData?.waktuPengerjaan}
                  </span>

                  <span className="flex items-center gap-2">
                    <LiaClock size="24" /> jumlah soal: {modulData?.jumlahSoal}
                  </span>
                </div>
              </div>
            </>
          }
        />
      </div>
    </>
  );
};

export default modulDetail;
