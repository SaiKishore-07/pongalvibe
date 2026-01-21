/* eslint-disable no-unused-vars */
import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { FiDownload } from "react-icons/fi";
import html2canvas from "html2canvas";
import confetti from "canvas-confetti";

import img1 from "../assets/sunrise.png";
import img2 from "../assets/kolam.png";
import img3 from "../assets/cow-img.png";

const templates = [
  { id: 1, name: "Sunrise", image: img1 },
  { id: 2, name: "Kolam", image: img2 },
  { id: 3, name: "Mattu", image: img3 },
];

export default function Wishes() {
  const [userName, setUserName] = useState("Kishore");
  const [message, setMessage] = useState(
    "Happy Pongal! 🌾 Wishing you joy and prosperity!"
  );
  const [selected, setSelected] = useState(templates[0]);
  const [downloading, setDownloading] = useState(false);

  const cardRef = useRef(null);

  const previewText = useMemo(() => {
    return {
      title: `Happy Pongal, ${userName}!`,
      msg: message,
      footer: "🌞 Pongalo Pongal! 🌞",
    };
  }, [userName, message]);

  // ✅ Confetti blast
  const fireConfetti = () => {
    confetti({
      particleCount: 160,
      spread: 85,
      origin: { y: 0.6 },
    });

    setTimeout(() => {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.65 },
      });
    }, 250);
  };

  // ✅ Download card as image (Tailwind v4 safe)
  const handleDownload = async () => {
    if (!cardRef.current) return;

    try {
      setDownloading(true);

      const canvas = await html2canvas(cardRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#000000",
        onclone: (clonedDoc) => {
          // ✅ Force safe styles to avoid "oklab" parse
          const clonedCard = clonedDoc.querySelector("#pongal-card");
          if (clonedCard) {
            clonedCard.style.backgroundColor = "#000000";
            clonedCard.style.color = "#ffffff";
          }
        },
      });

      const imageData = canvas.toDataURL("image/png");

      const link = document.createElement("a");
      link.href = imageData;
      link.download = `Pongal-Wish-${userName || "Card"}.png`;
      link.click();

      fireConfetti();
    } catch (err) {
      console.error(err);
      alert("Download failed! Check console.");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* ✅ Header */}
      <section className="max-w-6xl mx-auto px-4 md:px-10 pt-10 md:pt-16 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-white"
        >
          <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 text-sm font-semibold">
            🎉 Create Greeting Card
          </p>

          <h1 className="mt-5 text-4xl md:text-6xl font-extrabold leading-tight">
            Pongal Wishes
          </h1>

          <p className="mt-4 text-white/85 text-lg md:text-xl max-w-3xl">
            Create a personalized Pongal wish card with your name and message.
          </p>
        </motion.div>
      </section>

      {/* ✅ Layout */}
      <section className="max-w-6xl mx-auto px-4 md:px-10 pb-20">
        <div className="grid lg:grid-cols-2 gap-8">
          {/* ✅ Left: Form */}
          <div className="rounded-[2.5rem] bg-black/30 border border-white/20 backdrop-blur-md p-7 text-white shadow-xl shadow-black/20">
            <h2 className="text-2xl font-extrabold">📝 Customize</h2>

            <div className="mt-6 space-y-5">
              {/* Name */}
              <div>
                <label className="text-white/85 font-semibold">Your Name</label>
                <input
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Enter your name..."
                  className="mt-2 w-full px-4 py-3 rounded-2xl bg-white/10 border border-white/20 outline-none focus:border-white/40 text-white placeholder:text-white/60"
                />
              </div>

              {/* Message */}
              <div>
                <label className="text-white/85 font-semibold">Message</label>
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your Pongal wishes..."
                  rows={4}
                  className="mt-2 w-full px-4 py-3 rounded-2xl bg-white/10 border border-white/20 outline-none focus:border-white/40 text-white placeholder:text-white/60 resize-none"
                />
              </div>

              {/* Templates */}
              <div>
                <label className="text-white/85 font-semibold">
                  Choose Template
                </label>

                <div className="mt-3 grid grid-cols-3 gap-4">
                  {templates.map((temp) => (
                    <button
                      key={temp.id}
                      onClick={() => setSelected(temp)}
                      className={`rounded-2xl overflow-hidden border cursor-pointer transition ${selected.id === temp.id
                          ? "border-white"
                          : "border-white/20 hover:border-white/50"
                        }`}
                      type="button"
                    >
                      <img
                        src={temp.image}
                        alt={temp.name}
                        className="h-24 w-full object-cover"
                      />
                      <div className="bg-black/40 text-white text-xs font-bold py-2">
                        {temp.name}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* ✅ Download Button */}
              <button
                onClick={handleDownload}
                disabled={downloading}
                className={`mt-4 inline-flex items-center justify-center gap-2 w-full px-6 py-3 rounded-2xl font-extrabold transition ${downloading
                    ? "bg-white/50 text-black cursor-not-allowed"
                    : "bg-white text-black hover:scale-[1.01] cursor-pointer"
                  }`}
              >
                <FiDownload />
                {downloading ? "Downloading..." : "Download Card"}
              </button>
            </div>
          </div>

          {/* ✅ Right: Preview */}
          <div className="rounded-[2.5rem] bg-black/30 border border-white/20 backdrop-blur-md p-7 text-white shadow-xl shadow-black/20">
            <h2 className="text-2xl font-extrabold">👀 Preview</h2>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mt-6"
            >
              {/* ✅ Capture ONLY this safe card */}
              <div
                id="pongal-card"
                ref={cardRef}
                className="relative rounded-[2.5rem] overflow-hidden"
                style={{
                  backgroundColor: "#000000",
                  color: "#ffffff",
                  border: "1px solid rgba(255,255,255,0.25)",
                }}
              >
                <img
                  src={selected.image}
                  alt="Template"
                  style={{
                    width: "100%",
                    height: "420px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />

                {/* ✅ overlay (safe) */}
                <div
                  className="absolute inset-0"
                  style={{ backgroundColor: "rgba(0,0,0,0.35)" }}
                ></div>

                {/* ✅ text */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  <div>
                    <p
                      style={{
                        color: "rgba(255,255,255,0.8)",
                        fontWeight: 700,
                        fontSize: 14,
                      }}
                    >
                      🌾 Thai Pongal Wishes
                    </p>

                    <h3
                      style={{
                        marginTop: 12,
                        fontSize: 30,
                        fontWeight: 800,
                        lineHeight: 1.2,
                      }}
                    >
                      {previewText.title}
                    </h3>

                    <p
                      style={{
                        marginTop: 16,
                        fontSize: 18,
                        lineHeight: 1.6,
                        color: "rgba(255,255,255,0.9)",
                      }}
                    >
                      {previewText.msg}
                    </p>
                  </div>

                  <p style={{ fontWeight: 800, fontSize: 18 }}>
                    {previewText.footer}
                  </p>
                </div>
              </div>
            </motion.div>

            <p className="mt-5 text-white/70 text-sm">
              ✅ Tip: Preview card will be downloaded exactly like this.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
