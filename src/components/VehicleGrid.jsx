import React from "react";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import carImg from "../assets/car.jpeg";
import bikeImg from "../assets/bike.jpeg";
import truckImg from "../assets/truck.jpeg";
import craneImg from "../assets/cranes.jpeg";
import jcbImg from "../assets/jcb.jpeg";
import tractorImg from "../assets/tractor.jpeg";
import dumperImg from "../assets/dumper.jpeg";
import mixerImg from "../assets/mixer.png";
import lorryImg from "../assets/lorry.jpeg";

const vehicles = [
  { id: 1, title: "Cars", image: carImg },
  { id: 2, title: "Bikes", image: bikeImg },
  { id: 3, title: "Trucks", image: truckImg },
  { id: 4, title: "Cranes", image: craneImg },
  { id: 5, title: "JCB", image: jcbImg },
  { id: 6, title: "Tractor", image: tractorImg },
  { id: 7, title: "Dumper", image: dumperImg },
  { id: 8, title: "Mixer", image: mixerImg },
  { id: 9, title: "Lorry", image: lorryImg },
];

const VehicleGrid = () => {
  const navigate = useNavigate();

  return (
    <section id="vehicles" className="py-24 bg-black text-white">
      <div className="container mx-auto px-6">
     
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-3 tracking-tight">
            Our Vehicle Collection
          </h2>
          <p className="text-gray-400 text-sm md:text-base">
            Choose from our wide range of vehicles from luxury cars to heavy-duty trucks.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {vehicles.map((v) => (
            <div
              key={v.id}
              className="group rounded-3xl overflow-hidden border border-gray-200 bg-white shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >

              <div className="relative h-52 overflow-hidden">
                <img
                  src={v.image}
                  alt={v.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) =>
                    (e.target.src =
                      'https://via.placeholder.com/600x400?text=Image+Unavailable')
                  }
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
              </div>

              <div className="p-6 flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">
                  {v.title}
                </h3>

                <button
                  onClick={() => navigate(`/vehicles/${v.title.toLowerCase()}`)}
                  className="flex items-center justify-center w-9 h-9 rounded-full border border-gray-300 bg-gray-100 hover:bg-black transition-all"
                >
                  <ChevronRight className="w-4 h-4 text-gray-900 group-hover:text-white transition-colors" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VehicleGrid;
