import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Navbar = ({ isDetailsPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const textColor = "text-white";
  const bgColor =
    isScrolled || isDetailsPage ? "bg-neutral-900 shadow-lg" : "bg-transparent";

  const handleNavigation = (path) => {
    setIsOpen(false);
    navigate(path);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${bgColor} backdrop-blur-sm`}
    >
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
       
        <h1
          onClick={() => handleNavigation("/")}
          className={`text-3xl font-extrabold tracking-wide ${textColor} select-none cursor-pointer`}
        >
          Vayana
        </h1>

        <div className="hidden md:flex space-x-8">
          {[
            { label: "Home", path: "/" },
            { label: "Vehicles", path: "/vehicles" },
            { label: "About", path: "/about" },
            { label: "Contact", path: "/contact" },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavigation(item.path)}
              className={`relative font-medium ${textColor} transition-all duration-300 hover:text-gray-400 after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[2px] after:bg-gray-400 hover:after:w-full after:transition-all after:duration-300`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <button
          className={`md:hidden ${textColor}`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden bg-neutral-900 border-t border-gray-800 shadow-lg animate-fadeIn">
          <div className="flex flex-col items-center py-4 space-y-4">
            {[
              { label: "Home", path: "/" },
              { label: "Vehicles", path: "/vehicles" },
              { label: "About", path: "/about" },
              { label: "Contact", path: "/contact" },
            ].map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavigation(item.path)}
                className="text-white font-medium hover:text-gray-400 transition-all"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
