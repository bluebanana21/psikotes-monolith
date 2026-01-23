import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAlert } from "@/components/alert";
import { motion, AnimatePresence } from "framer-motion";
import bgImage from "@/pic/persada.jpg";
import { use } from "framer-motion/client";

type Step = "email" | "verify" | "reset";

function maskEmail(email: string) {
  if (!email) return "";
  const [local, domain] = email.split("@");
  if (!domain) return email;
  if (local?.length <= 2) return `${local[0]}***@${domain}`;
  return `${local?.slice(0, 2)}***@${domain}`;
}

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [otp, setOTP] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [step, setStep] = useState<Step>("email");

  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);
  const [resendLimit, setResendLimit] = useState(3);
  const [resendCount, setResendCount] = useState(0);
  const [serverMaskedEmail, setServerMaskedEmail] = useState("");

  const [emailSent, setEmailSent] = useState(false);
  const [verifyOTPPage, setVerifyOTP] = useState(false);
  const [updatePassword, setPasswordUpdate] = useState(false);
  const { showAlert } = useAlert();

  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3005/api/send-OTP", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: email }),
      });

      if (response.ok) {
        const data = await response.json();
        console.info(data);
        setEmailSent(true);
        setVerifyOTP(true);
      } else {
        const message = await response.text();
        showAlert("Email or password invalid", "error");
      }
    } catch (error) {
      console.error("Login error:", error);
      showAlert("Something went wrong. Please try again.", "error");
    }
  };

  const verifyOTP = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:3005/api/verify-OTP", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          otpCode: otp,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setVerifyOTP(false);
        setPasswordUpdate(true);
        console.info(data);
      } else {
        const message = await response.text();
        showAlert("Invalid or Expired OTP", "error");
      }
    } catch (error) {
      showAlert("Something went wrong", "error");
    }
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (newPassword != confirmPassword) {
        showAlert("Not the same Password");
        return;
      }

      const response = await fetch(
        "http://localhost:3005/api/change-password",
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email,
            password: newPassword,
          }),
        },
      );

      if (response.ok) {
        showAlert("Password successfully changed", "success");
        setTimeout(() => navigate("/"), 3000);
      } else {
        showAlert("Error occured, pleasy try again", "error");
      }
    } catch (error) {
      console.error("Login error:", error);
      showAlert("Something went wrong. Please try again.", "error");
    }
  };

  // Animation variants for the cards
  const cardVariants: any = {
    initial: { opacity: 0, x: 80, scale: 0.98 },
    animate: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.36 } },
    exit: { opacity: 0, x: -80, scale: 0.98, transition: { duration: 0.2 } },
  };

  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = setInterval(() => {
      setResendTimer((s) => {
        if (s <= 1) {
          clearInterval(t);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [resendTimer]);

  const handleSendOTP = async (e?: React.FormEvent) => {
    e?.preventDefault();
    setLoading(true);
    try {
      const response = await fetch("http://localhost:3005/api/send-OTP", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (response.ok) {
        const data = await response.json();

        setServerMaskedEmail(data.maskEmail || maskEmail(email));
        setStep("verify");
        setResendTimer(60);
        setResendCount(0);
        showAlert("Verification code sent to your email", "success");
      } else {
        const txt = await response.text();
        showAlert(txt || "Unable to send OTP", "error");
      }
    } catch (err) {
      console.error(err);
      showAlert("Something went wrong. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!/^\d{6}$/.test(otp)) {
      showAlert("Enter a valid 6-digit code", "error");
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("http://localhost:3005/api/verify-OTP", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, otpCode: otp }),
      });
      if (response.ok) {
        showAlert("OTP verified — you can set a new password", "success");
        setStep("reset");
      } else {
        const txt = await response.text();
        showAlert(txt || "Invalid or expired OTP", "error");
      }
    } catch (err) {
      console.error(err);
      showAlert("Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (newPassword !== confirmPassword) {
      showAlert("Passwords do not match", "error");
      return;
    }
    // optional: password strength check here
    setLoading(true);
    try {
      const response = await fetch(
        "http://localhost:3005/api/change-password",
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password: newPassword }),
        },
      );
      if (response.ok) {
        showAlert("Password successfully changed", "success");
        setTimeout(() => navigate("/"), 1000);
      } else {
        const txt = await response.text();
        showAlert(txt || "Error occurred, please try again", "error");
      }
    } catch (err) {
      console.error(err);
      showAlert("Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    if (resendTimer > 0) return;
    if (resendCount >= resendLimit) {
      showAlert(
        "You have reached the resend limit. Please try later or contact support.",
        "error",
      );
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("http://localhost:3005/api/resend-OTP", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (response.ok) {
        setResendCount((c) => c + 1);
        setResendTimer(60); // wait again
        showAlert("Verification code resent", "success");
      } else {
        const txt = await response.text();
        showAlert(txt || "Unable to resend OTP", "error");
      }
    } catch (err) {
      console.error(err);
      showAlert("Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
    >
      <div
        className="flex items-center justify-center min-h-screen relative overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: `url(${bgImage})`,
        }}
      >
        <AnimatePresence mode="wait">
          {/* Email Form */}
          {step === "email" && (
            <motion.div
              key="email-form"
              variants={cardVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full max-w-md mx-4"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8 z-20">
                <motion.h2
                  className="text-2xl font-bold p-4 mb-6 text-center"
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  Reset Password
                  <p className="text-sm font-light text-gray-600 mt-2 text-center">
                    Masukkan email yang terdaftar. Kami akan mengirim kode
                    verifikasi.
                  </p>
                </motion.h2>

                <motion.div
                  className="flex justify-center mb-6"
                  initial={{ y: -30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  <img
                    src="https://persada.id/assets/img/logo_persada.png"
                    alt="Logo"
                    className="w-40"
                  />
                </motion.div>

                <form onSubmit={handleSendOTP} className="space-y-4">
                  <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className="block text-sm font-medium text-gray-700">
                      Email
                    </label>

                    <input
                      type="email"
                      inputMode="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className=" input input-bordered w-full px-4 py-3 borderborder-gray-300 rounded-md transition-all"
                      required
                      aria-label="email"
                      minLength={5}
                    />
                  </motion.div>

                  <motion.button
                    type="submit"
                    className={`btn btn-primary w-full rounded-full ${loading ? "loading" : ""}`}
                    disabled={loading}
                    aria-disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    {loading ? "Sending..." : "Send Verification Code"}
                  </motion.button>
                </form>
              </div>
            </motion.div>
          )}

          {/* kita sampai sini dan yang atas masih fucked */}

          {/* OTP Verification Form */}
          {step === "verify" && (
            <motion.div
              key="verify-form"
              variants={cardVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full max-w-md mx-4"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8 z-20">
                <motion.h2
                  className="text-2xl font-bold mb-1 text-center"
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  Verify OTP
                  <p className="text-sm text-gray-600 mb-4 text-center">
                    Masukan 6-digit code yang telah dikirim ke{" "}
                    <strong>{serverMaskedEmail || maskEmail(email)}</strong>
                  </p>
                </motion.h2>

                <motion.div
                  className="flex justify-center mb-6"
                  initial={{ y: -30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  <img
                    src="https://persada.id/assets/img/logo_persada.png"
                    alt="Logo"
                    className="w-40"
                  />
                </motion.div>

                <form
                  onSubmit={handleVerifyOTP}
                  className="space-y-4 gap-2 flex flex-col justify-center items-center"
                >
                  <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      OTP Code
                    </label>
                    <input
                      type="text"
                      placeholder="Enter 6-digit code"
                      value={otp}
                      onChange={(e) =>
                        setOTP(e.target.value.replace(/\D/g, "").slice(0, 6))
                      }
                      className="input input-bordered w-full  px-4 py-3 border border-gray-300 text-center text-2xl tracking-widest"
                      inputMode="numeric"
                      required
                      maxLength={6}
                      autoFocus
                      aria-label="otp code"
                    />
                  </motion.div>

                  <motion.div className="flex items-center justify-between gap-3">
                    <motion.button
                      type="submit"
                      className={`btn btn-primary flex-1 rounded-full ${loading ? "loading" : ""}`}
                      disabled={loading}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      Verify OTP
                    </motion.button>

                    <motion.div className="flex flex-col items-end">
                      <motion.button
                        type="button"
                        className="btn btn-ghost text-sm"
                        onClick={handleResendOTP}
                        disabled={resendTimer > 0 || resendCount >= resendLimit || loading}
                        aria-disabled={resendTimer > 0 || resendCount >= resendLimit || loading}
                      >
                        {resendTimer > 0 ? `Resend in ${resendTimer}s` : `Resend`}
                      </motion.button>
                        <span className="text-sm text-gray-400">
                          {resendCount > 0 && `Ressend ${resendCount}/${resendLimit}`}
                        </span>
                    </motion.div>
                  </motion.div>

                  <motion.div className="text-sm text-gray-500 text-center">
                    <p>Didn't receive email? Check spam folder or try resend.</p>
                  </motion.div>
                </form>
              </div>
            </motion.div>
          )}

          {/* Password Reset Form */}
          {step === "reset" && (
            <motion.div
              key="reset-form"
              variants={cardVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full max-w-md mx-4"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-10 z-20">
                <motion.h2
                  className="text-2xl font-bold mb-6 text-center"
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  Set a New Password
                  <p className="text-sm text-gray-600 mb-4 text-center">
                    Choose a strong password for your account
                  </p>
                </motion.h2>

                <motion.div
                  className="flex justify-center mb-6"
                  initial={{ y: -30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  <img
                    src="https://persada.id/assets/img/logo_persada.png"
                    alt="Logo"
                    className="w-40"
                  />
                </motion.div>

                <form
                  onSubmit={handleChangePassword}
                  className="space-y-4 gap-2 flex flex-col justify-center items-center"
                >
                  <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      New Password
                    </label>
                    <input
                      type="password"
                      placeholder="Enter new password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="input input-bordered w-full border border-gray-300 "
                      required
                      minLength={8}
                      pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                      title="at least 8 characters with uppercase, lowercase, and number"
                    />
                  </motion.div>

                  <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Confirm Password
                    </label>
                    <input
                      type="password"
                      placeholder="Confirm password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className=" input input-bordered w-full border border-gray-300"
                      required
                      minLength={8}
                      pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                      title="Must match the password above"
                    />
                  </motion.div>

                  <motion.button
                    type="submit"
                    className={`btn btn-primary w-1/2 rounded-full ${loading ? "loading" : ""}`}
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    Set New Password
                  </motion.button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>{" "}
      </div>
    </motion.div>
  );
}
