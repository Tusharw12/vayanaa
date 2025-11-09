import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronLeft, Fuel, Gauge, IndianRupee, Car } from "lucide-react";

const VehicleSpecs = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state)
    return (
      <p className="pt-28 text-center text-gray-500 dark:text-gray-400">
        Vehicle not found.
      </p>
    );

  const { name, category, type, rate, mileage, image } = state;

  return (
    <section className="pt-28 pb-20 px-6 container mx-auto max-w-5xl">
     
      <button
        onClick={() => navigate(-1)}
        className="mb-8 flex items-center gap-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors font-medium"
      >
        <ChevronLeft className="w-5 h-5" /> Back
      </button>

      <div className="grid md:grid-cols-2 gap-10 items-center bg-white dark:bg-neutral-900 rounded-3xl shadow-lg border border-gray-200 dark:border-neutral-800 overflow-hidden">
   
        <div className="relative">
          <img
            src={image}
            alt={name}
            onError={(e) =>
              (e.target.src =
                "https://via.placeholder.com/600x400?text=Image+Unavailable")
            }
            className="w-full h-[400px] object-cover transition-transform duration-500 hover:scale-105"
          />
        </div>

        <div className="p-8">
          <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white tracking-tight">
            {name}
          </h1>

          <div className="space-y-4 text-gray-700 dark:text-gray-300">
            <div className="flex items-center gap-2">
              <Car className="w-5 h-5 text-gray-500" />
              <span><b>Category:</b> {category}</span>
            </div>
            <div className="flex items-center gap-2">
              <Gauge className="w-5 h-5 text-gray-500" />
              <span><b>Type:</b> {type}</span>
            </div>
            <div className="flex items-center gap-2">
              <IndianRupee className="w-5 h-5 text-gray-500" />
              <span><b>Rate per day:</b> ₹{rate}</span>
            </div>
            <div className="flex items-center gap-2">
              <Fuel className="w-5 h-5 text-gray-500" />
              <span><b>Mileage:</b> {mileage} km/l</span>
            </div>
            <div className="flex items-center gap-2">
              <Fuel className="w-5 h-5 text-gray-500" />
              <span><b>Fuel Options:</b> Petrol / Diesel / CNG / Electric</span>
            </div>
          </div>

          
          <button
            onClick={() => navigate("/book", { state })}
            className="mt-8 px-8 py-3.5 bg-black dark:bg-white text-white dark:text-black font-semibold rounded-xl shadow-md hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
          >
            Book Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default VehicleSpecs;
