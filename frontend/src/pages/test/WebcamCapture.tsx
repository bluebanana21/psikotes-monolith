import React, { useCallback, useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";

interface VerificationResult {
  verified: boolean;
  distance: number;
  threshold: number;
  model: string;
  detector_backend: string;
  similarity_metric: string;
  facial_areas?: {
    img1: { x: number; y: number; w: number; h: number };
    img2: { x: number; y: number; w: number; h: number };
  };
}

function WebcamCapture() {
  const webcamRef = useRef<Webcam>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [referenceImage, setReferenceImage] = useState<string | null>(null);
  const [verificationResult, setVerificationResult] =
    useState<VerificationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [mode, setMode] = useState<"verify" | "analyze">("verify");

  useEffect(() => {
    const interval = setInterval(() => {
      autoCapture();
    }, 5000); // 10 seconds

    return () => clearInterval(interval);
  }, [capturedImage, referenceImage]);

  const DEEPFACE_API_URL = "http://localhost:5005";

  // Capture photo from webcam
  const capturePhoto = useCallback(() => {
    if (!webcamRef.current) {
      setError("Webcam not available");
      return;
    }

    const imageSrc = webcamRef.current.getScreenshot();
    if (imageSrc) {
      setCapturedImage(imageSrc);
      setError(null);
      console.log("Photo captured successfully");
    }
  }, []);

  const handleReferenceImageUpload = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setReferenceImage(reader.result as string);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  // Convert base64 to blob for API request
  const base64ToBlob = (base64: string): Blob => {
    const base64Data = base64.split(",")[1];
    const byteCharacters = atob(base64Data);
    const byteNumbers = new Array(byteCharacters.length);

    for (let i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    const byteArray = new Uint8Array(byteNumbers);
    return new Blob([byteArray], { type: "image/jpeg" });
  };

  const verifyIdentity = async () => {
    if (!capturedImage || !referenceImage) {
      setError("Please capture a photo and upload a reference image");
      return;
    }

    setLoading(true);
    setError(null);
    setVerificationResult(null);

    try {
      const formData = new FormData();

      // Convert base64 images to blobs
      const capturedBlob = base64ToBlob(capturedImage);
      const referenceBlob = base64ToBlob(referenceImage);

      formData.append("img1", capturedBlob, "captured.jpg");
      formData.append("img2", referenceBlob, "reference.jpg");

      formData.append("model_name", "Facenet"); // Options: VGG-Face, Facenet, Facenet512, OpenFace, DeepFace, DeepID, ArcFace, Dlib, SFace, GhostFaceNet
      formData.append("detector_backend", "opencv"); // Options: opencv, ssd, dlib, mtcnn, retinaface, mediapipe, yolov8, yunet, centerface
      formData.append("distance_metric", "cosine"); // Options: cosine, euclidean, euclidean_l2

      const response = await fetch(`http://localhost:5005/verify`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Verification failed: ${response.statusText}`);
      }

      const result: VerificationResult = await response.json();
      setVerificationResult(result);

      console.log("Verification result:", result);
    } catch (err) {
      console.error("Verification error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Failed to verify identity. Make sure DeepFace service is running on port 5005.",
      );
    } finally {
      setLoading(false);
    }
  };

  async function autoCapture() {
    if (!webcamRef.current || !referenceImage) {
      console.error("webcam or reference image is unavalibale");
      return;
    }

    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) {
      return;
    }

    setCapturedImage(imageSrc);
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();

      const capturedBlob = base64ToBlob(imageSrc);
      const referenceBlob = base64ToBlob(referenceImage);

      formData.append("img1", capturedBlob, "captured.jpg");
      formData.append("img2", referenceBlob, "reference.jpg");

      formData.append("model_name", "Facenet"); // Options: VGG-Face, Facenet, Facenet512, OpenFace, DeepFace, DeepID, ArcFace, Dlib, SFace, GhostFaceNet
      formData.append("detector_backend", "opencv"); // Options: opencv, ssd, dlib, mtcnn, retinaface, mediapipe, yolov8, yunet, centerface
      formData.append("distance_metric", "cosine"); // Options: cosine, euclidean, euclidean_l2

      const response = await fetch(`http://localhost:5005/verify`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Verification failed: ${response.statusText}`);
      }

      const result: VerificationResult = await response.json();
      setVerificationResult(result);

      console.log("Verification result:", result);
    } catch (err) {
      console.error("Verification error:", err);
      setError(
        err instanceof Error
          ? err.message
          : "Failed to verify identity. Make sure DeepFace service is running on port 5005.",
      );
    } finally {
      setLoading(false);
    }
  }

  // Clear all data
  const resetCapture = () => {
    setCapturedImage(null);
    setVerificationResult(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-base-200 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8">
          DeepFace Identity Validation Test
        </h1>

        {/* Mode Selection */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            className={`btn ${mode === "verify" ? "btn-primary" : "btn-outline"}`}
            onClick={() => {
              setMode("verify");
              resetCapture();
            }}
          >
            Verification Mode
          </button>
        </div>

        {/* Error Display */}
        {error && (
          <div className="alert alert-error mb-6">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="stroke-current shrink-0 h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Webcam section */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">Live Webcam</h2>
              <div className="aspect-video bg-black rounded-lg overflow-hidden">
                <Webcam
                  ref={webcamRef}
                  audio={false}
                  screenshotFormat="image/jpeg"
                  videoConstraints={{
                    width: 1280,
                    height: 720,
                    facingMode: "user",
                  }}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="card-actions justify-end mt-4">
                <button
                  onClick={() => autoCapture()}
                  className="btn btn-primary"
                >
                  Capture Photo
                </button>
              </div>
            </div>
          </div>

          {/* Captured image section */}
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body">
              <h2 className="card-title">Captured Image</h2>
              <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden flex items-center justify-center">
                {capturedImage ? (
                  <img
                    src={capturedImage}
                    alt="Captured"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <p className="text-gray-400">No image captured yet</p>
                )}
              </div>
              <div className="card-actions justify-end mt-4">
                <button
                  onClick={resetCapture}
                  className="btn btn-outline"
                  disabled={!capturedImage}
                >
                  Reset
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Verification Mode - Reference Image Upload */}
        {mode === "verify" && (
          <div className="card bg-base-100 shadow-xl mt-6">
            <div className="card-body">
              <h2 className="card-title">Reference Image (For Verification)</h2>
              <p className="text-sm text-gray-600 mb-4">
                Upload a reference photo of the person to verify against
              </p>
              <input
                type="file"
                accept="image/*"
                onChange={handleReferenceImageUpload}
                className="file-input file-input-bordered w-full"
              />
              {referenceImage && (
                <div className="mt-4">
                  <img
                    src={referenceImage}
                    alt="Reference"
                    className="w-64 h-64 object-cover rounded-lg mx-auto"
                  />
                </div>
              )}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex justify-center gap-4 mt-6">
          <button
            onClick={verifyIdentity}
            className="btn btn-success btn-lg"
            disabled={loading || !capturedImage || !referenceImage}
          >
            {loading ? (
              <>
                <span className="loading loading-spinner"></span>
                Verifying...
              </>
            ) : (
              <>Verify Identity</>
            )}
          </button>
        </div>

        {/* Verif results */}
        {verificationResult && (
          <div className="card bg-base-100 shadow-xl mt-6">
            <div className="card-body">
              <h2 className="card-title">Verification Results</h2>
              <div
                className={`alert ${verificationResult.verified ? "alert-success" : "alert-error"}`}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="stroke-current shrink-0 h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d={
                      verificationResult.verified
                        ? "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        : "M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                    }
                  />
                </svg>
                <span className="font-bold text-lg">
                  {verificationResult.verified
                    ? "✅ Identity VERIFIED"
                    : "❌ Identity NOT VERIFIED"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-4">
                <div className="stat bg-base-200 rounded-lg">
                  <div className="stat-title">Distance</div>
                  <div className="stat-value text-2xl">
                    {verificationResult.distance.toFixed(4)}
                  </div>
                  <div className="stat-desc">Lower is better</div>
                </div>
                <div className="stat bg-base-200 rounded-lg">
                  <div className="stat-title">Threshold</div>
                  <div className="stat-value text-2xl">
                    {verificationResult.threshold.toFixed(4)}
                  </div>
                  <div className="stat-desc">Must be below threshold</div>
                </div>
              </div>

              <div className="mt-4">
                <p>
                  <strong>Model:</strong> {verificationResult.model}
                </p>
                <p>
                  <strong>Detector:</strong>{" "}
                  {verificationResult.detector_backend}
                </p>
                <p>
                  <strong>Similarity Metric:</strong>{" "}
                  {verificationResult.similarity_metric}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Setup Instructions */}
        <div className="alert alert-info mt-6">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            className="stroke-current shrink-0 w-6 h-6"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
          <div>
            <h3 className="font-bold">DeepFace Service Required</h3>
            <div className="text-sm">
              <p>Make sure the DeepFace service is running on port 5005:</p>
              <code className="bg-base-300 px-2 py-1 rounded mt-2 block">
                docker run -p 5005:5005 serengil/deepface
              </code>
              <p className="mt-2">
                Or clone and run:{" "}
                <code className="bg-base-300 px-2 py-1 rounded">
                  git clone https://github.com/serengil/deepface.git && cd
                  deepface/scripts && ./dockerize.sh
                </code>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default WebcamCapture;
