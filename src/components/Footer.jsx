import { NavLink } from "react-router-dom";

const links = [
    { path: "/", label: "Home" },
    { path: "/traditions", label: "Traditions" },
    { path: "/recipes", label: "Recipes" },
    { path: "/gallery", label: "Gallery" },
    { path: "/events", label: "Events" },
    { path: "/wishes", label: "Wishes" },
];

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black/25 backdrop-blur-md">
            <div className="max-w-6xl mx-auto px-4 md:px-10 py-10">
                <div className="flex flex-col md:flex-row gap-10 md:items-center md:justify-between">
                    {/* Left */}
                    <div className="text-white">
                        <h2 className="text-2xl font-extrabold tracking-wide mb-3">
                            🌾 PongalVibe TN
                        </h2>
                        <p className="mt-2 text-sm lg:text-lg text-white/75 max-w-md leading-relaxed">
                            A modern Pongal Festival web experience — traditions, recipes,
                            gallery, events, and personalized wishes 💛
                        </p>
                    </div>

                    {/* Links */}
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-x-10 gap-y-3">
                        {links.map((l) => (
                            <NavLink
                                key={l.path}
                                to={l.path}
                                className="text-white/80 hover:text-white font-semibold transition"
                            >
                                {l.label}
                            </NavLink>
                        ))}
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-10 pt-6 border-t border-white/60 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
                    <p className="text-white/90 text-sm lg:text-lg">
                        © {new Date().getFullYear()} PongalVibe • TN   
                    </p>

                    <p className="text-white/90 text-sm lg:text-lg lg:mr-4">
                        Made with ❤️ in Tamil Nadu
                    </p>
                </div>
            </div>
        </footer>
    );
}
