import React, { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/Navbar";
import Slider from "./components/Slider";
import VehicleGrid from "./components/VehicleGrid";
import AboutSection from "./components/AboutSection";
import ContactSection from "./components/ContactSection";

import VehicleDetails from "./pages/VehicleDetails";
import VehicleSpecs from "./pages/VehicleSpecs";
import BookingForm from "./pages/BookingForm";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);

  return null;
}

function AppContent() {
  const location = useLocation();

  const isDetailsPage =
    location.pathname.startsWith("/vehicles/") ||
    location.pathname.startsWith("/vehicle/") ||
    location.pathname.startsWith("/book");

  return (
    <div className="min-h-screen bg-black text-white transition-colors duration-500">
      <Navbar isDetailsPage={isDetailsPage} />
      <ScrollToTop />

      <Routes>
    
        <Route
          path="/"
          element={
            <>
              <Slider />
              <VehicleGrid />
              <AboutSection />
              <ContactSection />
            </>
          }
        />

      
        <Route path="/vehicles/:category" element={<VehicleDetails />} />
        <Route path="/vehicle/:id" element={<VehicleSpecs />} />
        <Route path="/book" element={<BookingForm />} />

        <Route
          path="/vehicles"
          element={<VehicleGrid />}
        />
        <Route path="/about" element={<AboutSection />} />
        <Route path="/contact" element={<ContactSection />} />
      </Routes>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        theme="dark"
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
