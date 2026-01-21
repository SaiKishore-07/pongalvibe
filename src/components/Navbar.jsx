import { NavLink } from "react-router-dom";
import logo from "../assets/logo.png";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/traditions", label: "Traditions" },
  { path: "/recipes", label: "Recipes" },
  { path: "/gallery", label: "Gallery" },
  { path: "/events", label: "Events" },
  { path: "/wishes", label: "Wishes" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="sticky top-0 z-50 backdrop:blur:md bg-black/30 border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 md:px-10 py-4 flex items-center justify-between">
        <NavLink to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="PongalVibe TN Logo"
            className="h-15 w-15 rounded-xl"
          />
          <h1 className="text-white font-bold text-xl tracking-wide">
            PongalVibe
          </h1>
        </NavLink>

        <div className="hidden md:flex sm:gap-3 md:gap-4 lg:gap-10 text-2xlx">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `text-xl font-semibold transition ${isActive
                  ? "text-yellow-300"
                  : "text-white/80 hover:text-white"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>

        <button onClick={() => setOpen(!open)} className="cursor-pointer md:hidden w-10 h-10 rounded-xl bg-white/10 border border-white/20 text-white flex items-center justify-center"
          aria-label="Toggle Menu">
          {open ? <FiX className="text-2xl" /> : <FiMenu className="text-2xl" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden px-4 pb-5 text-center">
          <div className="rounded-2xl bg-black/40 border border-white/20 backdrop-blur-md p-4 flex flex-col gap-3">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)} // ✅ close menu after click
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl font-semibold transition ${isActive
                    ? "bg-white/15 text-yellow-300 text-2xl"
                    : "text-white/90 hover:bg-white/10 text-2xl"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}

    </nav>
  );
}
