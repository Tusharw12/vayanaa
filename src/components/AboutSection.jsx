import React from "react";
import { FaCar, FaMotorcycle, FaTruck, FaSmile } from "react-icons/fa";

const AboutSection = () => (
  <section
    id="about"
    className="min-h-screen flex items-center justify-center bg-black text-white py-24 px-6"
  >
    <div className="container mx-auto flex flex-col lg:flex-row items-center gap-16">
      
      <div className="lg:w-1/2 text-center lg:text-left space-y-6">
        <h2 className="text-5xl md:text-6xl font-extrabold">
          About <span className="text-gray-400">Vayana</span>
        </h2>

        <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-xl mx-auto lg:mx-0">
          At <span className="font-semibold text-white">RentRide</span>, we make mobility effortless. 
          Whether you need a car for comfort, a bike for adventure, or heavy machinery for work 
          we provide quality, reliability, and excellence in every ride. <br />
          Experience convenience, safety, and performance all in one place.
        </p>

        <p className="text-gray-200 font-medium text-lg">
          Join thousands of happy customers who trust{" "}
          <span className="font-semibold text-white">RentRide</span> for their mobility needs.
        </p>
      </div>

      <div className="lg:w-1/2 grid grid-cols-2 gap-6">
        {[
          {
            icon: <FaCar className="text-white text-5xl mb-3" />,
            title: "Cars",
            desc: "Comfortable and premium vehicles for daily or leisure rides.",
          },
          {
            icon: <FaMotorcycle className="text-white text-5xl mb-3" />,
            title: "Bikes",
            desc: "Adventure-ready bikes for thrill seekers and daily commutes.",
          },
          {
            icon: <FaTruck className="text-white text-5xl mb-3" />,
            title: "Trucks",
            desc: "Reliable trucks for cargo, construction, and industrial needs.",
          },
          {
            icon: <FaSmile className="text-white text-5xl mb-3" />,
            title: "Customer Satisfaction",
            desc: "We prioritize your happiness and safety above all.",
          },
        ].map((item, i) => (
          <div
            key={i}
            className="flex flex-col items-center text-center bg-gray-900/80 backdrop-blur-md p-6 rounded-2xl border border-gray-700 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
          >
            {item.icon}
            <h3 className="font-semibold text-lg text-white mb-1">
              {item.title}
            </h3>
            <p className="text-gray-300 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default AboutSection;
