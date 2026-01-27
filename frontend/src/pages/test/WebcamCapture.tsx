import React from "react";
import Webcam from "react-webcam";

function WebcamCapture() {
  const webcamRef = React.useRef<any>();
  const [imgSrc, setImgSrc] = React.useState(null);

  const capture = React.useCallback(() => {
    if (!webcamRef.current) {
      return;
    }
    console.log("take picture");
    const imageSrc = webcamRef.current.getScreenshot();
    setImgSrc(imageSrc);
  }, [webcamRef, setImgSrc]);

  return (
    <>
      hello
      <Webcam audio={false} ref={webcamRef} screenshotFormat="image/jpeg" />
      <button onClick={capture} className="btn">
        Capture photo
      </button>
      {imgSrc && <img src={imgSrc} />}
    </>
  );
}

export default WebcamCapture;
// https://www.npmjs.com/package/react-webcam
