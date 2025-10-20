import { useParams } from "react-router-dom";
import { useEffect } from "react";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import AdminLayout from "@/layout/AdminLayout";
import TableData from "@/components/tables";
import DetailList from "@/components/detail_list";
import KostickChart from "@/components/kostick_chart";
import { span } from "framer-motion/client";

const SurveyDetail = () => {
  const { id } = useParams();
  const { setBreadcrumbs } = useBreadcrumb();

  useEffect(() => {
    setBreadcrumbs([
      { label: "Survey", path: "/super-admin/Survey" },
      { label: `User ${id}`, path: `/super-admin/Survey/${id}` },
    ]);
  }, [id, setBreadcrumbs]);

    const user = {
      name: "RADITYA ABHINAYA",
      email: "raagaming77@gmail.com",
      usia: "17",
      gender: "L",
      pendidikan: "SMK",
      tanggalTes: "14 October 20025",
      nilai_iq: "120"
    };

  const items = [
    { key: "Nama :", value: <span className="uppercase">{user.name}</span>},
    { key: "Email :", value: <span>{user.email}</span>},
    { key: "Usia: :", value: <span>{user.usia}</span>},
    { key: "Gender :", value: <span>{user.gender}</span>},
    { key: "Pendidikan :", value: <span>{user.pendidikan}</span>},
    { key: "Tanggal tes :", value: <span>{user.tanggalTes}</span>},
    { key: "Nilai IQ :", value: <span>{user.nilai_iq}</span>}
  ]
  
 
  return (
    <div className="h-auto w-full p-6 px-40 justify-center">
      <div className="card card-border rounded-xl bg-base-100 h-200 w-full">
        <div className="w-full h-40 rounded-t-xl bg-my-gradient">
        </div>

        <div className=" p-6">
          <div className="h-full flex flex-col p-1 ">
            <div className="h-auto flex gap-5 justify-between items-start">
              <div className="inline-block">
                <DetailList title="Detail Peserta" items={items}/>
              </div>

              <div className="card card-border h-full w-full bg-base-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <KostickChart/>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SurveyDetail;
