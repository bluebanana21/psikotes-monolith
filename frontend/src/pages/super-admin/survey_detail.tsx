import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { useBreadcrumb } from "@/context/breadcrumbContext";
import AdminLayout from "@/layout/AdminLayout";
import TableData from "@/components/tables";
import DetailList from "@/components/detail_list";
import KostickChart from "@/components/kostick_chart";
import { span } from "framer-motion/client";

interface responseType {
  success: string;
  message: string;
  data: fuck;
}

interface fuck {
  id: number;
  name: string;
  email: string;
  password: string;
  jenisKelamin: string;
  education: string
  DoB: Date,
  PoB: string,
  role: string,
  status: string,
  userId: number,
  G: number,
  L: number,
  I: number,
  T: number,
  V: number,
  S: number,
  R: number,
  D: number,
  C: number,
  E: number,
  N: number,
  A: number,
  P: number,
  X: number,
  B: number,
  O: number,
  Z: number,
  K: number,
  F: number,
  W: number,
  resultId: number,
  testDate: Date,
  jumlahBenar: number,
  description: string,
  IQscore: number,
  scale: number
}

const SurveyDetail = () => {
  const { id } = useParams();
  const [userData, setUserData] = useState<responseType>()
  const { setBreadcrumbs } = useBreadcrumb();

  const getAge = (DoB: Date) => {
    var today = new Date();
    var birthDate = new Date(DoB);
    var age = today.getFullYear() - birthDate.getFullYear();
    var m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }


  useEffect(() => {
    setBreadcrumbs([
      { label: "Survey", path: "/super-admin/Survey" },
      { label: `User ${id}`, path: `/super-admin/Survey/${id}` },
    ]);

    fetch(`http://localhost:3005/api/get-user-scores/${id}`).then((res) => res.json()).then((data) => { setUserData(data); }).catch(error => console.error(`error fetching results: ${error}`))
  }, [id, setBreadcrumbs]);

  if (!userData || !userData.data) return <div>User results data not found</div>

  const userInfo = userData.data;

  const age = getAge(userInfo.DoB)
  const items = [
    { key: "Nama :", value: <span className="uppercase">{userInfo.name || '-'}</span> },
    { key: "Email :", value: <span>{userInfo.email || '-'}</span> },
    { key: "Usia: :", value: <span>{age || '-'}</span> },
    { key: "Gender :", value: <span>{userInfo.jenisKelamin || '-'}</span> },
    { key: "Pendidikan :", value: <span>{userInfo.education || userInfo.education || '-'}</span> },
    { key: "Tanggal tes :", value: <span>{userInfo.testDate.toString().slice(0, 19).replace('T', ' ')}</span> },
    { key: "Nilai IQ :", value: <span>{userInfo.IQscore || '-'}</span> }
  ];


  return (
    <div className="h-auto w-full p-6 px-40 justify-center">
      <div className="card card-border rounded-xl bg-base-100 h-200 w-full">
        <div className="w-full h-40 rounded-t-xl bg-my-gradient">
        </div>

        <div className=" p-6">
          <div className="h-full flex flex-col p-1 ">
            <div className="h-auto flex gap-5 justify-between items-start">
              <div className="inline-block">
                <DetailList title="Detail Peserta" items={items} />
              </div>

              <div className="card card-border h-full w-full bg-base-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <KostickChart userId={userInfo.userId} />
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
