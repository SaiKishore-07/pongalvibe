/* eslint-disable no-unused-vars */
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FiArrowRight, FiImage } from "react-icons/fi";
import { GiCorn, GiCow, GiFire } from "react-icons/gi";
import heroImg from "../assets/hero-img.png";

import g1 from "../assets/kolam.png"
import g2 from "../assets/pongal-pot.png";
import g3 from "../assets/cow-img.png";
import g4 from "../assets/food.png";


const highlights = [
  {
    title: "Bhogi",
    desc: "Old habits burn, new beginnings start with joy.",
    icon: <GiFire className="text-2xl" />,
  },
  {
    title: "Thai Pongal",
    desc: "Gratitude to Sun God & nature for the harvest season.",
    icon: <GiCorn className="text-2xl" />,
  },
  {
    title: "Mattu Pongal",
    desc: "Celebrate our cattle — the real heroes of farming.",
    icon: <GiCow className="text-2xl" />,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <section className="max-w-6xl mx-auto px-4 md:px-10 pt-10 md:pt-16 pb-14">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* left content  */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="text-white"
          >
            <p
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 border
                        border-white/20 text-sm md:text-lg font-semibold"
            >
              🌞 Happy Thai Pongal • Tamil Nadu
            </p>

            <h1 className="mt-5 text-4xl md:text-5xl font-extrabold leading-tight">
              Celebrate <span className="text-yellow-200">Pongal</span> with
              <br />
              Joy, Kolam & Harvest Vibes 🌾
            </h1>

            <p className="mt-5 text-white/90 text-lg md:text-xl leading-relaxed">
              Pongal is Tamil Nadu's harvest festival. A celebration of
              gratitude, tradition, and togetherness — with sweet pongal,
              sugarcane, and colorful kolams!
            </p>

            <div className="mt-7 flex flex-wrap gap-4">
              <Link
                to="/traditions"
                className="inline-flex items-center gap-2 bg-white text-black font-bold px-5
                py-3 rounded-2xl hover:scale-[1.02] transition"
              >
                Explore Traditions <FiArrowRight />
              </Link>

              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 bg-black/30 text-white font-bold px-5 py-3 rounded-2xl border border-white/20 hover:bg-black/40 transition"
              >
                View Gallery <FiImage />
              </Link>
            </div>

            {/* quick stats  */}
            <div className="mt-10 grid grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white/20 border border-white/30 p-4 text-center">
                <p className="text-2xl mb-1 font-bold">4</p>
                <p className="text-sm md:text-md text-white/80">
                  Festival Days
                </p>
              </div>
              <div className="rounded-2xl bg-white/20 border border-white/30 p-4 text-center">
                <p className="text-2xl font-extrabold">100+</p>
                <p className="text-sm  md:text-md text-white/80">
                  Kolam Designs
                </p>
              </div>
              <div className="rounded-2xl bg-white/20 border border-white/30 p-4 text-center">
                <p className="text-2xl font-extrabold">∞</p>
                <p className="text-sm  md:text-md text-white/80">
                  Happy Moments
                </p>
              </div>
            </div>
          </motion.div>

          {/* right image  */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className=" absolute -inset-6 bg-white/40 blur-2xl rounded-[2.5rem] md:mb-30"></div>

            <motion.img
              src={heroImg}
              alt="Pongal Hero"
              className="relative md:h-90 w-full rounded-[2.5rem] border border-white/20 shadow-2xl md:mb-30"
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </div>
      </section>

      {/* highlishts  */}
      <section className="max-w-6xl mx-auto px-4 md:px-10 pb-16">
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-white text-2xl md:text-4xl font-extrabold"
        >
          Pongal Highlights ✨
        </motion.h2>

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {highlights.map((item) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="rounded-2xl bg-white/20 border border-white/30 p-6 text-white"
            >
              <div className="w-15 h-15 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center">
                {item.icon}
              </div>
              <h3 className="mt-4 font-extrabold text-2xl">{item.title}</h3>
              <p className="mt-2 text-md text-white/80">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ✅ GALLERY PREVIEW */}
      <section className="max-w-6xl mx-auto px-4 md:px-10 pb-16">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-white text-2xl md:text-4xl font-extrabold">
            Festival Gallery 🖼️
          </h2>

          <Link
            to="/gallery"
            className="text-white/90 hover:text-white font-semibold underline underline-offset-4"
          >
            View All
          </Link>
        </div>

        {/* Placeholder image boxes */}
        {/* ✅ Gallery Preview Images */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {[g1, g2, g3, g4].map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.25 }}
              className="relative h-40 rounded-2xl overflow-hidden bg-black/30 border border-white/20 shadow-xl shadow-black/20"
            >
              <img
                src={img}
                alt={`Gallery Preview ${i + 1}`}
                className="h-full w-full object-cover"
              />

              {/* overlay */}
              <div className="absolute inset-0 bg-black/25"></div>

              {/* label */}
              <div className="absolute bottom-3 left-3 text-white font-bold text-sm bg-black/40 px-3 py-1 rounded-xl border border-white/15">
                Preview {i + 1}
              </div>
            </motion.div>
          ))}
        </div>

      </section>

      <section className="max-w-6xl mx-auto px-4 md:px-10 pb-20">
        <div className="rounded-[2.5rem] bg-black/30 border border-white/20 p-8 md:p-12 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <h2 className="text-2xl md:text-4xl font-extrabold">
              Create Your Pongal Wish Card 🎉
            </h2>
            <p className="mt-3 text-white/80">
              Personalize wishes with your name and share beautiful Pongal
              greetings.
            </p>
          </div>

          <Link
            to="/wishes"
            className="inline-flex items-center gap-2 bg-white text-black font-bold px-6 py-3 rounded-2xl hover:scale-[1.02] transition"
          >
            Generate Wishes <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}
