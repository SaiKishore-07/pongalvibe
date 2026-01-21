/* eslint-disable no-unused-vars */
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiSearch, FiX } from "react-icons/fi";
import { recipesData } from "../data/recipesData";
import recipeImg from "../assets/recipe-img.png";
import pongalImg from "../assets/pongal-img.png";

export default function Recipes() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const filteredReciepes = useMemo(() => {
    return recipesData.filter((r) => {
      const matchSearch = r.title.toLowerCase().includes(search.toLowerCase());
      const matchFilter = filter === "All" ? true : r.type === filter;
      return matchSearch && matchFilter;
    });
  }, [search, filter]);
  return (
    <div className="min-h-screen">
      <section className="max-w-6xl mx-auto px-4 md:px-10 pt-10 md:pt-16 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-white"
        >
          <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border border-white/20 text-sm md:text-lg font-semibold">
            🍯 Traditional Pongal Dishes
          </p>

          <div className="flex flex-col md:flex-row justify-between items-center gap-10">
            {/* Left Content */}
            <div className="text-center md:text-left">
              <h1 className="mt-5 text-4xl md:text-6xl font-extrabold leading-tight text-white">
                Pongal Recipes
              </h1>

              <p className="mt-4 text-white/85 text-lg md:text-xl max-w-3xl">
                Sweet and savory recipes for Pongal festival — easy steps and
                clean ingredients list.
              </p>
            </div>

            {/* Right Image */}
            <div className="relative w-full md:w-95 lg:w-105">
              <div className="absolute -inset-4 bg-white/10 blur-2xl rounded-[2.5rem]"></div>

              <img
                src={pongalImg}
                alt="Pongal Recipes"
                className="relative  md:h-50  w-full rounded-2xl border border-white/20 shadow-2xl object-cover"
              />
            </div>
          </div>
        </motion.div>
      </section>

      {/* search and filters  */}
      <section className="max-w-6xl mx-auto px-4 md:px-10 pb-10">
        <div className="grid gap-5 md:grid-cols-[1fr_auto] items-center">
          <div className="flex items-center gap-3 rounded-2xl bg-black/30 border border-white/20 px-4 py-3 backdrop:blur-md">
            <FiSearch className="text-white/70 text-xl" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search recipes..."
              className="w-full bg-transparent outline-none text-white placeholder:text-white/60"
            />
          </div>

          <div className="flex gap-3">
            {["All", "Sweet", "Savoty"].map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-5 py-3 rounded-2xl border font-bold transition cursor-pointer ${
                  filter === t
                    ? "bg-white text-black border-white"
                    : "bg-black/30 text-white border-white/20 hover:bg-black/40"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-10 pb-20">
        <div className="grid md:grid-cols-3 gap-6">
          {filteredReciepes.map((r) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true }}
              className="rounded-[2.5rem] bg-black/30 border border-white/20 overflow-hidden backdrop-blur-md shadow-xl shadow-black/20 text-white"
            >
              <div className="relative h-54 w-full overflow-hidden">
                <img
                  src={recipeImg}
                  alt={r.title}
                  className="h-full w-full object-cover hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/30"></div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-xl font-extrabold">{r.title}</h2>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/15 border border-white/20">
                    {r.type}
                  </span>
                </div>

                <p className="mt-3 text-white/80">{r.desc}</p>

                <div className="mt-4 flex gap-3 text-sm text-white/80">
                  <span className="px-3 py-1 rounded-xl bg-white/10 border border-white/10">
                    ⏱ {r.time}
                  </span>
                  <span className="px-3 py-1 rounded-xl bg-white/10 border border-white/10">
                    ⭐ {r.level}
                  </span>
                </div>

                <button
                  onClick={() => setSelected(r)}
                  className="mt-6 w-full px-5 py-3 rounded-2xl bg-white text-black font-extrabold hover:scale-[1.01] transition"
                >
                  View Recipe
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredReciepes.length === 0 && (
          <p className="text-center text-white/80 mt-10 text-lg">
            No recipes found 😕
          </p>
        )}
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
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setSelected(null)}
            ></div>

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 25 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 25 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-3xl rounded-[2.5rem] bg-white/10 border border-white/20 backdrop-blur-md p-8 text-white shadow-2xl"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-5 right-5 w-10 h-10 rounded-xl bg-white/15 border border-white/20 hover:bg-white/25 transition flex items-center justify-center cursor-pointer"
              >
                <FiX className="text-xl" />
              </button>

              <h2 className="text-3xl font-extrabold">{selected.title}</h2>
              <p className="mt-2 text-white/80">{selected.desc}</p>

              <div className="mt-6 grid md:grid-cols-2 gap-6">
                {/* ingredients */}
                <div className="rounded-2xl bg-black/30 border border-white/20 p-5">
                  <h3 className="text-xl font-extrabold mb-3">
                    🧂 Ingredients
                  </h3>
                  <ul className="space-y-2 text-white/85">
                    {selected.ingredients.map((ing, i) => (
                      <li key={i}>• {ing}</li>
                    ))}
                  </ul>
                </div>

                {/* steps */}
                <div className="rounded-2xl bg-black/30 border border-white/20 p-5">
                  <h3 className="text-xl font-extrabold mb-3">👨‍🍳 Steps</h3>
                  <ol className="space-y-2 text-white/85">
                    {selected.steps.map((st, i) => (
                      <li key={i}>
                        <span className="font-bold">{i + 1}.</span> {st}
                      </li>
                    ))}
                  </ol>
                </div>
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
