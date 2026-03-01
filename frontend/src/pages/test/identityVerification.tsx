import { useAlert } from "../../components/alert";
import { useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import type Webcam from "react-webcam";

interface VerificationResult {
  verified: boolean;
  distance: number;
  threshold: number;
  model: string;
  detector_backend: string;
  similarity_metric: string;
}

const DEEPFACE_API_URL = "http://localhost:5005";
const VERIFY_INTERVAL_MS = 15000; // 15 seconds

function base64ToBlob(base64: string): Blob {
  const base64Data = base64.split(",")[1];
  const byteCharacters = atob(base64Data);
  const byteNumbers = new Array(byteCharacters.length);

  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }

  const byteArray = new Uint8Array(byteNumbers);
  return new Blob([byteArray], { type: "image/jpeg" });
}

export function useIdentityVerification(
  webcamRef: React.RefObject<Webcam | null>,
  referenceImage: string | null | undefined,
  enabled: boolean,
  // userId: string | null,
) {
  const navigate = useNavigate();
  const { showAlert } = useAlert();
  const userId = localStorage.getItem("userId");
  console.log("Component is ", enabled);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  // Prevent overlapping requests if one is still in-flight
  const isVerifyingRef = useRef(false);

  const verify = useCallback(async () => {
    console.log("[IV] verify called — isVerifying:", isVerifyingRef.current);
    if (isVerifyingRef.current) return;
    if (!webcamRef.current || !referenceImage) {
      console.warn(
        "[IdentityVerification] Webcam or reference image not available.",
      );
      return;
    }

    const imageSrc = webcamRef.current.getScreenshot();
    if (!imageSrc) {
      console.warn("[IdentityVerification] Failed to capture screenshot.");
      return;
    }

    isVerifyingRef.current = true;

    try {
      const formData = new FormData();
      formData.append("img1", base64ToBlob(imageSrc), "captured.jpg");
      formData.append("img2", base64ToBlob(referenceImage), "reference.jpg");
      formData.append("model_name", "Facenet");
      formData.append("detector_backend", "opencv");
      formData.append("distance_metric", "cosine");
      console.log("Sending data to API");

      const response = await fetch(`${DEEPFACE_API_URL}/verify`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Verification failed: ${response.statusText}`);
      }

      const result: VerificationResult = await response.json();

      console.log(
        `[IdentityVerification] ${result.verified ? "VERIFIED" : "NOT VERIFIED"} | distance: ${result.distance.toFixed(4)} | threshold: ${result.threshold.toFixed(4)}`,
      );

      // Alert only on failure so it doesn't spam on success
      if (!result.verified) {
        console.warn(
          "[IdentityVerification] Identity check failed — distance exceeded threshold.",
        );

        // Log user out of session if identity unverified
        try {
          await fetch(`http://localhost:3005/api/put-violations/${userId}`, {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              violations: 1,
            }),
          });

          const response = await fetch("http://localhost:3005/api/logout", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          });

          if (response.ok) {
            await response.json();
            localStorage.clear();
            showAlert("successfully logged out", "success");
            setTimeout(() => navigate("/"), 2000);
          } else {
            showAlert(`unable to logout ${response}`, "error");
          }
        } catch (error) {
          console.error(`logout error: ${error}`);
          showAlert(`error ${error}`, "error");
        }
      }
    } catch (err) {
      console.error(
        "[IdentityVerification] Error:",
        err instanceof Error ? err.message : err,
      );
    } finally {
      isVerifyingRef.current = false;
    }
  }, [webcamRef, referenceImage]);

  useEffect(() => {
    console.log(
      "[IV] effect fired — enabled:",
      enabled,
      "refImage:",
      !referenceImage,
    );
    // Dont start if not enabled or missing reference image
    if (!enabled || !referenceImage) {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    // Run evey 8 seconds
    console.log("[IV] Starting verification interval");
    void verify();
    intervalRef.current = setInterval(() => void verify(), VERIFY_INTERVAL_MS);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [enabled, referenceImage, verify]);
}
