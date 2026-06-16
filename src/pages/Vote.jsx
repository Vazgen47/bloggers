import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

export default function Vote() {
  const [params] = useSearchParams();

  const name = params.get("name");
  const image = params.get("image");

  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [generatedCode, setGeneratedCode] = useState("");
  const [message, setMessage] = useState("");

  const sendCode = () => {
    const randomCode = Math.floor(100000 + Math.random() * 900000);
    setGeneratedCode(randomCode.toString());
    alert("Demo code: " + randomCode);
    setStep(2);
  };

  const confirmVote = () => {
    if (code === generatedCode) {
      setStep(3);
      setMessage("You voted successfully 🎉");
    } else {
      setMessage("Wrong code ❌");
    }
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">

      {/* TITLE */}
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-5xl font-bold mb-10"
      >
        Voting System
      </motion.h1>

      {/* BLOGGER CARD */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center w-80"
      >
        <motion.img
          src={image}
          className="w-32 h-32 rounded-full mx-auto mb-4"
          whileHover={{ scale: 1.1, rotate: 3 }}
          transition={{ type: "spring", stiffness: 200 }}
        />

        <h2 className="text-xl font-semibold">{name}</h2>
      </motion.div>

      {/* STEPS */}
      <AnimatePresence mode="wait">

        {/* STEP 1 */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="mt-6 flex flex-col gap-3 w-80"
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="p-3 rounded-xl text-black"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              onClick={sendCode}
              className="bg-white text-black py-3 rounded-xl font-bold hover:scale-105 transition"
            >
              Send Verification Code
            </button>
          </motion.div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="mt-6 flex flex-col gap-3 w-80"
          >
            <input
              type="text"
              placeholder="Enter code"
              className="p-3 rounded-xl text-black"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />

            <button
              onClick={confirmVote}
              className="bg-white text-black py-3 rounded-xl font-bold hover:scale-105 transition"
            >
              Confirm Vote
            </button>
          </motion.div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="mt-10 text-green-400 text-2xl font-bold"
          >
            🎉 You voted successfully!
          </motion.div>
        )}

      </AnimatePresence>

      {/* MESSAGE */}
      {message && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 text-gray-400"
        >
          {message}
        </motion.p>
      )}
    </div>
  );
}