import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAlert } from "@/components/alert";
import { motion, AnimatePresence } from "framer-motion";
import bgImage from "@/pic/persada.jpg";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [otp, setOTP] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [verifyOTPPage, setVerifyOTP] = useState(false)
  const [updatePassword, setPasswordUpdate] = useState(false)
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
        console.info(data)
        setEmailSent(true)
        setVerifyOTP(true)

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
          otpCode: otp
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setVerifyOTP(false)
        setPasswordUpdate(true)
        console.info(data)
      } else {
        const message = await response.text();
        showAlert("Invalid or Expired OTP", "error");
      }

    } catch (error) {
      showAlert("Something went wrong", "error");
    }
  }

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (newPassword != confirmPassword) {
        showAlert("Not the same Password")
        return;
      }

      const response = await fetch("http://localhost:3005/api/change-password", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email,
          password: newPassword
        })
      })

      if (response.ok) {
        showAlert("Password successfully changed", "success")
        setTimeout(() => navigate("/"), 3000);
      } else {
        showAlert("Error occured, pleasy try again", "error");
      }
    } catch (error) {
      console.error("Login error:", error);
      showAlert("Something went wrong. Please try again.", "error");
    }
  }

  // Animation variants for the cards
  const cardVariants: any = {
    initial: {
      opacity: 0,
      x: 100,
      scale: 0.9
    },
    animate: {
      opacity: 1,
      x: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    },
    exit: {
      opacity: 0,
      x: -100,
      scale: 0.9,
      transition: {
        duration: 0.3,
        ease: "easeIn"
      }
    }
  };

  return (
    <motion.div
      transition={{ type: "tween", duration: 0.35, ease: "easeInOut" }}
    >
      <div
        className="flex items-center justify-center min-h-screen relative overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${bgImage})`,
        }}
      >

        <AnimatePresence mode="wait">
          {/* Email Form */}
          {!emailSent && (
            <motion.div
              key="email-form"
              variants={cardVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full max-w-md mx-4"
            >
              <div className="bg-white rounded-3xl shadow-2xl p-10 z-20 justify-center">
                <motion.h2
                  className="text-2xl font-bold p-4 gap-2 mb-6 text-center"
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  Reset Password
                  <p className="text-sm font-light text-gray-600 mt-2">
                    Enter your email below and we'll send a verification code to reset your password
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

                <form onSubmit={handleSubmit} className="space-y-2 gap-2 flex flex-col justify-center items-center">
                  <motion.div
                    initial={{ x: -50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.4 }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <div className="relative">
                      <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                        required
                      />
                    </div>
                  </motion.div>

                  <motion.button
                    type="submit"
                    className=" btn btn-primary w-3/4 rounded-3xl"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    Send Verification Code
                  </motion.button>
                </form>
              </div>
            </motion.div>
          )
          }

          {/* OTP Verification Form */}
          {
            verifyOTPPage && (
              <motion.div
                key="otp-form"
                variants={cardVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="w-full max-w-md mx-4"
              >
                <div className="bg-white rounded-3xl shadow-2xl p-10 z-20">
                  <motion.h2
                    className="text-2xl font-bold p-4 gap-2 mb-6 text-center"
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    Verify OTP
                    <p className="text-sm font-light text-gray-600 mt-2">
                      Enter the 6-digit code we just sent to your email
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

                  <form onSubmit={verifyOTP} className="space-y-4 gap-2 flex flex-col justify-center items-center">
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
                        onChange={(e) => setOTP(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all text-center text-2xl tracking-widest"
                        required
                        maxLength={6}
                        pattern="[0-9]{6}"
                      />
                    </motion.div>

                    <motion.button
                      type="submit"
                      className="btn btn-primary w-1/2 rounded-3xl"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                    >
                      Verify OTP
                    </motion.button>
                  </form>
                </div>
              </motion.div>
            )
          }

          {/* Password Reset Form */}
          {
            updatePassword && (
              <motion.div
                key="password-form"
                variants={cardVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="w-full max-w-md mx-4"
              >
                <div className="bg-white rounded-3xl shadow-2xl p-10 z-20">
                  <motion.h2
                    className="text-2xl font-bold p-4 gap-2 mb-6 text-center"
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                  >
                    Set a New Password
                    <p className="text-sm font-light text-gray-600 mt-2">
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

                  <form onSubmit={changePassword} className="space-y-4 gap-2 flex flex-col justify-center items-center">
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
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                        required
                        minLength={8}
                        pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                        title="Must be at least 8 characters with uppercase, lowercase, and number"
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
                        placeholder="Re-enter password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                        required
                        minLength={8}
                        pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                        title="Must match the password above"
                      />
                    </motion.div>

                    <motion.button
                      type="submit"
                      className="btn btn-primary w-1/2 rounded-3xl"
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
            )
          }
        </AnimatePresence >      </div >

    </motion.div >
  );
}

export default ForgotPassword;
