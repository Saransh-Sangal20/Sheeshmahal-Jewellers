import "@/App.css";
import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import ScrollToTop from "@/components/ScrollToTop";

// Pages
const HomePage = lazy(() => import("@/pages/HomePage"));
const GalleryPage = lazy(() => import("@/pages/GalleryPage"));
const RatesPage = lazy(() => import("@/pages/RatesPage"));
const AboutPage = lazy(() => import("@/pages/AboutPage"));
const ContactPage = lazy(() => import("@/pages/ContactPage"));
const LocationPage = lazy(() => import("@/pages/LocationPage"));

// Components
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppWidget from "@/components/WhatsAppWidget";

function App() {
  return (
    <div className="App min-h-screen bg-stone-50 overflow-x-clip flex flex-col">
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <main className="flex-1">
          <Suspense
            fallback={
              <div className="min-h-[60vh] flex flex-col items-center justify-center gap-3 text-stone-500">
                <div className="w-10 h-10 rounded-full border-2 border-stone-200 border-t-amber-600 animate-spin" />
                <span className="font-serif text-sm tracking-widest uppercase text-stone-600">
                  Loading Sheeshmahal...
                </span>
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/rates" element={<RatesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/location" element={<LocationPage />} />
            </Routes>
          </Suspense>
        </main>
        <Footer />
        <WhatsAppWidget />
        <Toaster position="top-right" />
      </BrowserRouter>
    </div>
  );
}

export default App;
