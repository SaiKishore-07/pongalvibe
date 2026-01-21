/* eslint-disable no-unused-vars */
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiX } from "react-icons/fi";
import { galleryData } from "../data/galleryData";

const tabs = ["All", "Kolam", "Food", "Festival", "Mattu", "Village", "Kaanum"];

export default function Gallery() {
  const [active, setActive] = useState("All");
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(() => {
    return active === "All"
      ? galleryData
      : galleryData.filter((item) => item.category === active);
  }, [active]);

  return (
    <div className="min-h-screen">
      <section className="max-w-6xl mx-auto px-4 md:px-10 pt-10 md:pt-16 pb-10">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-white"
        >
          <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 text-sm md:text-lg font-semibold">
            🖼️ Pongal Memories
          </p>

          <h1 className="mt-5 text-4xl md:text-6xl font-extrabold leading-tight">
            Festival Gallery
          </h1>

          <p className="mt-4 text-white/85 text-lg md:text-xl max-w-3xl">
            Explore beautiful moments of Pongal — kolams, pongal pot, sugarcane,
            village celebrations, and Mattu Pongal vibes.
          </p>
        </motion.div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-10 pb-8">
        <div className="flex flex-wrap gap-3">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`px-5 py-3 rounded-2xl border font-bold transition cursor-pointer ${
                active === t
                  ? "bg-white text-black border-white"
                  : "bg-black/30 text-white border-white/20 hover:bg-black/40"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-10 pb-20">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filtered.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true }}
              className="break-inside-avoid rounded-[2.5rem] overflow-hidden bg-black/30 border border-white/20 backdrop-blur-md shadow-xl shadow-black/20 cursor-pointer hover:scale-[1.01] transition"
              onClick={() => setSelected(item)}
            >
              <div className="relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-50 object-cover"
                />
                <div className="absolute inset-0 bg-black/15"></div>
              </div>

              <div className="p-5 text-white">
                <p className="text-sm text-white/70 font-semibold">
                  {item.category}
                </p>
                <h2 className="text-lg font-extrabold">{item.title}</h2>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/85 backdrop-blur-sm"
              onClick={() => setSelected(null)}
            ></div>

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 25 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 25 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-4xl rounded-[2.5rem] overflow-hidden bg-black/30 border border-white/20 backdrop-blur-md shadow-2xl"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-5 right-5 z-10 w-10 h-10 rounded-xl bg-black/65 border border-white/20 hover:bg-black/55 transition flex items-center justify-center cursor-pointer"
              >
                <FiX className="text-xl text-white" />
              </button>

              <img
                src={selected.image}
                alt={selected.title}
                className="w-full max-h-[80vh] object-contain bg-black"
              />

              <div className="p-6 text-white">
                <p className="text-white/70 text-sm font-semibold">
                  {selected.category}
                </p>

                <h2 className="text-2xl font-extrabold">{selected.title}</h2>

                <p className="mt-2 text-white/80">{selected.desc}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
