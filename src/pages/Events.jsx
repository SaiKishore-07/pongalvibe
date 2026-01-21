/* eslint-disable no-unused-vars */
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { FiClock, FiMapPin } from "react-icons/fi";

const events = [
  {
    time: "05:30 AM",
    title: "Surya Pongal Prayer",
    desc: "Start the day with gratitude to the Sun God and nature.",
    location: "Home / Temple",
    icon: "🌞",
  },
  {
    time: "07:00 AM",
    title: "Pongal Cooking Ceremony",
    desc: "Cook Pongal in a clay pot — 'Pongalo Pongal!' moment.",
    location: "Home Backyard",
    icon: "🍯",
  },
  {
    time: "10:00 AM",
    title: "Family Feast",
    desc: "Enjoy banana leaf meal: sweet pongal, ven pongal, vadai, chutney.",
    location: "Dining Area",
    icon: "🍽️",
  },
  {
    time: "04:30 PM",
    title: "Village Celebration",
    desc: "Cultural programs, kolam competitions, and Pongal vibes.",
    location: "Village Ground",
    icon: "🎉",
  },
  {
    time: "06:30 PM",
    title: "Evening Wishes & Sharing",
    desc: "Send wishes, spend time with family and enjoy the festival night.",
    location: "Home",
    icon: "💛",
  },
];

// ✅ Set Pongal start time (change if you want)
const getPongalTarget = () => {
  const now = new Date();
  const target = new Date(now);
  target.setHours(6, 0, 0, 0); // 6:00 AM today
  // If already passed, move to next day
  if (target.getTime() < now.getTime()) {
    target.setDate(target.getDate() + 1);
  }
  return target;
};

export default function Events() {
  const targetTime = useMemo(() => getPongalTarget(), []);
  const [timeLeft, setTimeLeft] = useState(() => calcTimeLeft(targetTime));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calcTimeLeft(targetTime));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetTime]);

  const isDone = timeLeft.total <= 0;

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
            📅 Festival Schedule
          </p>

          <h1 className="mt-5 text-4xl md:text-6xl font-extrabold leading-tight">
            Pongal Events
          </h1>

          <p className="mt-4 text-white/85 text-lg md:text-xl max-w-3xl">
            Follow the festival schedule and never miss the best Pongal moments.
          </p>
        </motion.div>
      </section>

      {/* ✅ Countdown Banner */}
      <section className="max-w-6xl mx-auto px-4 md:px-10 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2.5rem] border border-white/20 shadow-2xl"
        >
          {/* Background image */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-70"
            style={{ backgroundImage: "url('/events-bg.png')" }}
          ></div>

          {/* overlay */}
          <div className="absolute inset-0 bg-black/50"></div>

          {/* content */}
          <div className="relative p-8 md:p-12 text-white">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div>
                <h2 className="text-2xl md:text-4xl font-extrabold">
                  {isDone ? "🎉 Happy Pongal!" : "⏳ Pongal Starts In"}
                </h2>

                <p className="mt-3 text-white/85 text-base md:text-lg max-w-xl">
                  {isDone
                    ? "Enjoy your festival day with joy, food and family ❤️"
                    : "Countdown to the festival moments — ready for Pongalo Pongal?"}
                </p>
              </div>

              {/* Timer */}
              <div className="grid grid-cols-3 gap-4">
                <TimerBox label="Hours" value={timeLeft.hours} />
                <TimerBox label="Minutes" value={timeLeft.minutes} />
                <TimerBox label="Seconds" value={timeLeft.seconds} />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ✅ Timeline */}
      <section className="max-w-6xl mx-auto px-4 md:px-10 pb-20">
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-white text-2xl md:text-4xl font-extrabold"
        >
          Today’s Schedule ✨
        </motion.h2>

        <div className="mt-8 grid gap-6">
          {events.map((ev, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              viewport={{ once: true }}
              className="rounded-[2.5rem] bg-black/30 border border-white/20 backdrop-blur-md p-7 text-white shadow-xl shadow-black/20"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                {/* left */}
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-white/15 border border-white/20 flex items-center justify-center text-2xl">
                    {ev.icon}
                  </div>

                  <div>
                    <p className="text-white/70 text-sm font-semibold flex items-center gap-2">
                      <FiClock /> {ev.time}
                    </p>
                    <h3 className="text-xl md:text-2xl font-extrabold mt-1">
                      {ev.title}
                    </h3>
                    <p className="mt-2 text-white/85">{ev.desc}</p>
                  </div>
                </div>

                {/* right */}
                <div className="md:text-right text-white/80 font-semibold flex items-center gap-2 md:justify-end">
                  <FiMapPin />
                  <span>{ev.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

/* ✅ Timer box UI */
function TimerBox({ label, value }) {
  return (
    <div className="rounded-2xl bg-white/15 border border-white/20 p-4 min-w-22.5 text-center">
      <p className="text-3xl font-extrabold">
        {String(value).padStart(2, "0")}
      </p>
      <p className="text-white/80 text-sm font-semibold mt-1">{label}</p>
    </div>
  );
}

/* ✅ Countdown helper */
function calcTimeLeft(targetDate) {
  const total = targetDate.getTime() - new Date().getTime();

  if (total <= 0) {
    return { total: 0, hours: 0, minutes: 0, seconds: 0 };
  }

  const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((total / (1000 * 60)) % 60);
  const seconds = Math.floor((total / 1000) % 60);

  return { total, hours, minutes, seconds };
}
