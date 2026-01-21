import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Traditions from "./pages/Traditions";
import Recipes from "./pages/Recipes";
import Gallery from "./pages/Gallery";
import Events from "./pages/Events";
import Wishes from "./pages/Wishes";
import NotFound from "./pages/NotFound";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import { AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import PageWrapper from "./components/PageWrapper";



export default function App() {
  const location = useLocation();

  return (
    <div className="min-h-screen relative bg-linear-to-br from-orange-600 via-yellow-500 to-green-600">
      {/* ✅ Background overlay layer */}
      <div className="absolute inset-0 bg-black/15"></div>

      {/* ✅ Content layer */}
      <div className="relative z-10">
        <ScrollToTop />
        <Navbar />

        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/traditions" element={<PageWrapper><Traditions /></PageWrapper>} />
            <Route path="/recipes" element={<PageWrapper><Recipes /></PageWrapper>} />
            <Route path="/gallery" element={<PageWrapper><Gallery /></PageWrapper>} />
            <Route path="/events" element={<PageWrapper><Events /></PageWrapper>} />
            <Route path="/wishes" element={<PageWrapper><Wishes /></PageWrapper>} />
            <Route path="*" element={<PageWrapper><NotFound /></PageWrapper>} />
          </Routes>
        </AnimatePresence>

        <Footer />
      </div>
    </div>
  );
}
