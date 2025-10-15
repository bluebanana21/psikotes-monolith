import React from "react";
import imageToAdd from "../../public/soal-CIFT/1-page/1-soal.png";
function GetImage() {


  return (
    <div className="flex items-center justify-center min-h-screen bg-base-200">

      <img src={require(`../../public/soal-CIFT/1-page/1-soal.png`)} alt="Image" />;

    </div>
  );
}

export default GetImage;
