/* eslint-disable no-unused-vars */
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GiFire, GiSun, GiCow, GiFamilyHouse } from "react-icons/gi";
import { FiX } from "react-icons/fi";

const traditions = [
  {
    id: 1,
    title: "Bhogi",
    date: "Day 1",
    icon: <GiFire className="text-3xl" />,
    short: "A fresh start — people burn old items and welcome new beginnings.",
    long: [
      "Bhogi is celebrated before Thai Pongal.",
      "People clean their homes and discard old items.",
      "In villages, bonfires are lit early morning to symbolize letting go of old things.",
      "It represents a fresh beginning and positive mindset.",
    ],
  },
  {
    id: 2,
    title: "Thai Pongal",
    date: "Day 2",
    icon: <GiSun className="text-3xl" />,
    short:
      "Main day of Pongal — cooking sweet pongal and thanking the Sun God.",
    long: [
      "Thai Pongal is the most important day in the festival.",
      "Families cook Pongal in a clay pot — when milk overflows, people cheer 'Pongalo Pongal!'",
      "It's a celebration of harvest, nature, and gratitude.",
      "Homes are decorated with kolam, sugarcane, and banana leaves.",
    ],
  },
  {
    id: 3,
    title: "Mattu Pongal",
    date: "Day 3",
    icon: <GiCow className="text-3xl" />,
    short:
      "Celebration for cattle — thanking cows and bulls for farming support.",
    long: [
      "Mattu Pongal honors cattle — essential helpers in agriculture.",
      "Cows are bathed, decorated with garlands and paint.",
      "Special food is offered to cattle.",
      "In some places, Jallikattu and cattle races are organized.",
    ],
  },
  {
    id: 4,
    title: "Kaanum Pongal",
    date: "Day 4",
    icon: <GiFamilyHouse className="text-3xl" />,
    short:
      "Day of family outing — people meet relatives, travel, and enjoy together.",
    long: [
      "Kaanum Pongal is a relaxing day after celebrations.",
      "Families visit relatives, temples, and picnic spots.",
      "It represents togetherness and bonding.",
      "People share food, stories, and enjoy cultural programs.",
    ],
  },
];

export default function Traditions() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-15 pointer-events-none"
        style={{ backgroundImage: "url('/traditional-img3.png')" }}
      ></div>

      <div className="absolute inset-0  pointer-events-none"></div>

      {/* ✅ Header Section */}
      <section className="max-w-6xl mx-auto px-4 md:px-10 pt-10 md:pt-16 pb-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-white"
        >
          <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 text-sm md:text-lg font-semibold">
            🌾 4 Days • 4 Traditions
          </p>

          <h1 className="mt-5 text-4xl md:text-6xl font-extrabold leading-tight">
            Pongal Traditions
          </h1>

          <p className="mt-4 text-white/85 text-lg md:text-xl max-w-3xl">
            Pongal is celebrated for 4 days in Tamil Nadu. Each day has a unique
            meaning — gratitude, fresh start, cattle celebration, and family
            bonding.
          </p>
        </motion.div>
      </section>

      {/* ✅ Tradition Cards */}
      <section className="max-w-6xl mx-auto px-4 md:px-10 pb-20 relative z-10">
        <div className="grid md:grid-cols-2 gap-6">
          {traditions.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="rounded-[2.5rem] bg-black/20 border border-white/30 p-7 text-white shadow-xl shadow-black/20 backdrop-blur-md"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center">
                    {item.icon}
                  </div>

                  <div>
                    <p className="text-white/70 text-md md:text-xl mb-1 font-semibold">
                      {item.date}
                    </p>
                    <h2 className="text-xl md:text-2xl font-extrabold">
                      {item.title}
                    </h2>
                  </div>
                </div>

                <button
                  className="px-5 py-3 rounded-xl bg-white/15 border border-white/20 hover:bg-white/25 transition text-sm font-bold my-auto cursor-pointer"
                  onClick={() => setSelected(item)}
                >
                  Read More
                </button>
              </div>

              <p className="mt-5 text-white/95 text-lg md:text-xl leading-relaxed">
                {item.short}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ✅ Modal Popup */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* background overlay */}
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setSelected(null)}
            ></div>

            {/* modal box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 25 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 25 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-2xl rounded-[2.5rem] bg-white/10 border border-white/20 backdrop-blur-md p-8 text-white shadow-2xl"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-5 right-5 w-10 h-10 rounded-xl bg-white/15 border border-white/20 hover:bg-white/25 transition flex items-center justify-center cursor-pointer"
              >
                <FiX className="text-xl" />
              </button>

              <div className="flex items-center gap-5">
                <div className="w-20 h-20 rounded-2xl bg-white/20 border border-white/20 flex items-center justify-center">
                  {selected.icon}
                </div>
                <div>
                  <p className="text-white/70 text-md mb-1 font-semibold">
                    {selected.date}
                  </p>
                  <h2 className="text-3xl font-extrabold">{selected.title}</h2>
                </div>
              </div>

              <div className="mt-6 space-y-4 text-md">
                {selected.long.map((line, index) => (
                  <p key={index} className="text-white/85 leading-relaxed">
                    • {line}
                  </p>
                ))}
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  onClick={() => setSelected(null)}
                  className="px-8 py-3 rounded-2xl bg-white text-black font-extrabold hover:scale-[1.02] transition cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
