import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const ContactSection = () => (
  <section
    id="contact"
    className="py-24 bg-black text-white"
  >
    <div className="container mx-auto px-6 text-center">
     
      <h2 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
        Contact <span className="text-gray-400">Us</span>
      </h2>

      <p className="text-lg text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
        Need assistance? Our support team is here to help you with bookings or vehicle inquiries.
      </p>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {[
          {
            icon: <FaPhoneAlt className="text-white text-3xl mb-4" />,
            text: "+91 9284174673",
          },
          {
            icon: <FaEnvelope className="text-white text-3xl mb-4" />,
            text: "twaghmode01@gmail.com",
          },
          {
            icon: <FaMapMarkerAlt className="text-white text-3xl mb-4" />,
            text: "Office no 1, Runwal Green, Mulund, Mumbai-40081, Maharashtra, India",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-center text-center bg-gray-900/80 backdrop-blur-md rounded-2xl border border-gray-700 shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 p-8 w-full max-w-sm min-h-[200px]"
          >
            {item.icon}
            <p className="text-gray-200 font-medium text-base leading-relaxed">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ContactSection;
