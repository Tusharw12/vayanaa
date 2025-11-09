import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronLeft } from "lucide-react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const BookingForm = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    startDate: "",
    endDate: "",
    pickup: "",
    drop: "",
    fuelType: "Petrol",
  });

  const [total, setTotal] = useState(0);
  const rate = state?.rate || 2500;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const calculateTotal = (start, end) => {
    const s = new Date(start);
    const e = new Date(end);
    const diff = (e - s) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff * rate : 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    setForm(updated);
    if (updated.startDate && updated.endDate) {
      setTotal(calculateTotal(updated.startDate, updated.endDate));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (Object.values(form).some((v) => !v)) {
      toast.error("Please fill all fields before booking!");
      return;
    }

    const templateParams = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      vehicleName: state?.vehicleName || "Selected Vehicle",
      fuelType: form.fuelType,
      startDate: form.startDate,
      endDate: form.endDate,
      pickup: form.pickup,
      drop: form.drop,
      total: total,
    };

    emailjs
      .send("service_hoz6yoq", "template_908lu6a", templateParams, "HqXFwZinFTw6Y4Oh4")
      .then(
        () => {
          toast.success(`Booking Confirmed! Total: ₹${total}`);
          setTimeout(() => navigate("/"), 2000);
        },
        (error) => {
          console.error("EmailJS Error:", error);
          toast.error("Failed to send booking email. Please try again.");
        }
      );
  };

  if (!state)
    return (
      <p className="pt-28 text-center text-gray-400">
        No vehicle selected.
      </p>
    );

  return (
    <section className="pt-28 pb-20 px-6 bg-black min-h-screen flex justify-center items-start">
      <ToastContainer position="top-right" autoClose={3000} />

      <div className="w-full max-w-lg">
     
        <button
          onClick={() => navigate(-1)}
          className="mb-8 flex items-center gap-2 text-gray-300 font-medium hover:text-white transition"
        >
          <ChevronLeft className="w-5 h-5" />
          Back
        </button>

        <h1 className="text-4xl font-extrabold mb-6 text-center text-white">
          Book Your Ride
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-neutral-900 border border-neutral-800 shadow-xl rounded-2xl p-8 space-y-5"
        >
     
          {[
            { name: "name", placeholder: "Full Name", type: "text" },
            { name: "email", placeholder: "Email", type: "email" },
            { name: "phone", placeholder: "Phone Number", type: "tel" },
          ].map((field) => (
            <input
              key={field.name}
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              className="w-full p-3 rounded-xl border border-neutral-700 bg-neutral-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-gray-500 focus:outline-none transition"
              value={form[field.name]}
              onChange={handleChange}
            />
          ))}

         
          <div className="flex gap-4">
            <input
              type="date"
              name="startDate"
              className="w-1/2 p-3 rounded-xl border border-neutral-700 bg-neutral-800 text-white focus:ring-2 focus:ring-gray-500 focus:outline-none transition"
              value={form.startDate}
              onChange={handleChange}
            />
            <input
              type="date"
              name="endDate"
              className="w-1/2 p-3 rounded-xl border border-neutral-700 bg-neutral-800 text-white focus:ring-2 focus:ring-gray-500 focus:outline-none transition"
              value={form.endDate}
              onChange={handleChange}
            />
          </div>

          <select
            name="fuelType"
            className="w-full p-3 rounded-xl border border-neutral-700 bg-neutral-800 text-white focus:ring-2 focus:ring-gray-500 focus:outline-none transition"
            value={form.fuelType}
            onChange={handleChange}
          >
            <option>Petrol</option>
            <option>Diesel</option>
            <option>CNG</option>
            <option>Electric</option>
          </select>

          <input
            type="text"
            name="pickup"
            placeholder="Pickup Location"
            className="w-full p-3 rounded-xl border border-neutral-700 bg-neutral-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-gray-500 focus:outline-none transition"
            value={form.pickup}
            onChange={handleChange}
          />
          <input
            type="text"
            name="drop"
            placeholder="Drop Location"
            className="w-full p-3 rounded-xl border border-neutral-700 bg-neutral-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-gray-500 focus:outline-none transition"
            value={form.drop}
            onChange={handleChange}
          />

     
          {total > 0 && (
            <p className="text-center text-lg font-semibold text-gray-300">
              Total: ₹{total}
            </p>
          )}

       
          <button
            type="submit"
            className="w-full py-3 mt-4 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition-all duration-300 shadow-md"
          >
            Confirm Booking
          </button>
        </form>
      </div>
    </section>
  );
};

export default BookingForm;
