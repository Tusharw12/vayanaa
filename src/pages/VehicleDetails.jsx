
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, Search } from "lucide-react";
const allVehicles = {
  cars: [
    { name: "Toyota Fortuner", type: "SUV", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuqciAVgVGY5aCKLqWXN5cgmZCo6BqzDr9yA&s" },
    { name: "Maruti Swift", type: "Hatchback", image: "https://www.team-bhp.com/sites/default/files/styles/amp_high_res/public/Swift%201.jpeg" },
    { name: "Hyundai Creta", type: "SUV", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSUvXpOBXmNbhkkw6EI4XVMiM9rvxU2XjWX9g&s" },
    { name: "Honda City", type: "Sedan", image: "https://i.ytimg.com/vi/rOpU7xnxwBE/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLDlwEmIDj_t0ALwZDENXplquCMYbw" },
    { name: "Tata Nexon", type: "SUV", image: "https://imgd.aeplcdn.com/664x374/n/cw/ec/141867/nexon-facelift-exterior-right-front-three-quarter-69.jpeg?isig=0&q=80" },
    { name: "Kia Seltos", type: "SUV", image: "https://upload.wikimedia.org/wikipedia/commons/5/5c/Kia_Seltos_SP2_PE_Snow_White_Pearl_%286%29_%28cropped%29.jpg" },
    { name: "Mahindra XUV700", type: "SUV", image: "https://spn-sta.spinny.com/blog/20220228144159/Mahindra-XUV700.jpg?compress=true&quality=80&w=1200&dpr=2.6" },
    { name: "Skoda Octavia", type: "Sedan", image: "https://cdn.skoda-auto.com/images/sites/encom-v2/d2f646c4-d7bb-4ff7-aea7-073297017d84/d4176ec24dbd6a16ad73a7ee85b3dd2b/ModelCharacterGalleryModule/7632a1f0aa516594d6a0e94356eefae7250acf63669750b30971a08237c5496b/Default_bp1920_1.webp" },
  ],
  bikes: [
    { name: "Bajaj Pulsar", type: "Sport", image: "https://images.ctfassets.net/2sam6k0rncvg/7tp1cOVipeYUmvUKWpSmqw/6399783b4ab1d88a574cf35e0655e7fd/4.jpg?w=3840&q=75" },
    { name: "Kawasaki Ninja", type: "Sport", image: "https://m.media-amazon.com/images/I/51k3ZQO4iNL._AC_UF1000,1000_QL80_.jpg" },
    { name: "Suzuki Hayabusa", type: "Cruiser", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnnTmvnnPHtswRu1w8c48BvZGR9geUFx04gQ&s" },
    { name: "Royal Enfield Classic", type: "Cruiser", image: "https://cdn.bikedekho.com/processedimages/royal-enfield/classic350/source/classic35068b6db31f3948.jpg?imwidth=400&impolicy=resize" },
    { name: "Yamaha R15", type: "Sport", image: "https://imgd.aeplcdn.com/664x374/n/bw/models/colors/yamaha-yzf-r15-sparky-green-1486843393896.jpg?20190103151915&q=80" },
    { name: "Hero Splendor", type: "Commuter", image: "https://5.imimg.com/data5/SELLER/Default/2023/9/340130009/WY/MJ/LC/34913336/hero-splendor-plus-bs-vi-bike-500x500.jpg" },
    { name: "KTM Duke", type: "Sport", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRE7z8wXb3O5e2Bbu66vaISVyuMf7DgpOLjGA&s" },
    { name: "Honda CB350", type: "Cruiser", image: "https://images.financialexpressdigital.com/2020/10/honda-hness-cb350-main.jpg" },
  ],
  trucks: [
    { name: "Tata Ace", type: "Mini Truck", image: "https://www.shutterstock.com/shutterstock/photos/2492019627/display_1500/stock-photo-kathmandu-nepal-july-urban-minitruck-tata-ace-ht-in-the-city-street-2492019627.jpg" },
    { name: "Mahindra Blazo", type: "Heavy Duty", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBwZCSjQcqqoWTCgB7w9g5vs8U5DtcxCbnGQ&s" },
    { name: "Ashok Leyland Dost", type: "Pickup", image: "https://res.cloudinary.com/dz4x78ghb/image/fetch/c_scale,q_30,w_300,f_auto/https://www.trucksbuses.com/uploads/526_d87205df81a843628718b32bbfa0a1a2Web_Banner_1420x465_2.jpg" },
    { name: "Eicher Pro", type: "Container", image: "https://www.cmv360.com/_next/image?url=https%3A%2F%2Fd1odgbsvvxl2qd.cloudfront.net%2Fsmall_Eicher_Pro_6035_Truck_4_4cb7e19a6c.webp&w=3840&q=100" },
    { name: "Volvo FH", type: "Heavy Duty", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvlpZgtIet14W3qr0Xxyd9L2VHjqpSQ6hLkA&s" },
    { name: "Scania R500", type: "Container", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1v10vdqPpAxmC01VEw5sMtxkhGsDjN1O8hw&s" },
    { name: "Mercedes Actros", type: "Heavy Duty", image: "https://img.autocarpro.in/autocarpro/IMG/667/65667/18c0166-028.jpg" },
  ],
  cranes: [
    { name: "Mobile Crane 1", type: "Mobile Crane", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-PyKTex0XeSc4t8XFJ4oW8gO0ruRiqVQJ-g&s" },
    { name: "Tower Crane 1", type: "Tower Crane", image: "https://www.nbmcw.com/images/16-Material-Handling/44089-TOWER-CRANES.webp" },
    { name: "Crawler Crane 1", type: "Crawler Crane", image: "https://www.nbmcw.com/images/nbm-media/Equipments/Cranes-Materialhandling/37646-Liebherr-Crawler-Crane.jpg" },
    { name: "Hydraulic Crane 1", type: "Hydraulic Crane", image: "https://images.pexels.com/photos/29502184/pexels-photo-29502184/free-photo-of-ace-mobile-crane-in-outdoor-construction-site.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500" },
    { name: "Mobile Crane 2", type: "Mobile Crane", image: "https://t3.ftcdn.net/jpg/00/22/43/58/360_F_22435844_WOsydnWjBjCfdAaGId0CxXk0ahEOWeqs.jpg" },
  ],
  jcb: [
    { name: "JCB Backhoe 1", type: "Backhoe", image: "https://desimachines.com/wp-content/uploads/2025/03/desi-machines-backhoe-loader-jcb-3dx-5.jpg" },
    { name: "JCB Loader 1", type: "Loader", image: "https://www.jcb.com/globalassets/digizuite/67950-3dx_xtra_270x180-pixel-01/Img_1424x891" },
    { name: "JCB Excavator 1", type: "Excavator", image: "https://5.imimg.com/data5/SELLER/Default/2022/9/BB/RD/CI/4352756/jcb-225lc-excavator.jpg" },
    { name: "JCB Backhoe 2", type: "Backhoe", image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo29_qfwqzowwlv3-4w4rGuz2LAOCfegQZRQ&s" },
  ],
  tractor: [
    { name: "John Deere 5055E", type: "Utility", image: "https://s3.ap-southeast-1.amazonaws.com/delen/uploads/88c14c40-c958-47ba-be10-5007bd8b875b-small-New%20Project.webpr" },
    { name: "Massey Ferguson 5700", type: "Row Crop", image: "https://assets.tractorjunction.com/tractor-junction/assets/images/upload/massey-ferguson-9563.webp?width=387&height=230" },
    { name: "Sonalika DI 55 RX", type: "Mini", image: "https://www.google.com/url?sa=i&url=https%3A%2F%2Fwww.tractorsdekho.com%2Fsonalika-tractors&psig=AOvVaw1Gjnyg_CkhXHqAskR_XJu5&ust=1762784427895000&source=images&cd=vfe&opi=89978449&ved=0CBUQjRxqFwoTCIDU3e6h5ZADFQAAAAAdAAAAABAE" },
    { name: "New Holland 5040", type: "Utility", image: "https://assets.tractorjunction.com/tractor-junction/assets/images/upload/new-holland-3032-nx-1706849508.webp?width=347&height=202" },
  ],
  dumper: [
    { name: "Volvo Rigid Dumper", type: "Rigid", image: "https://www.volvoce.com/-/media/aprimo/images/rigid-haulers/r60e/volvo-benefit-rigid-hauler-r60e-t2-access-more-uptime-2324x1200.jpg?v=U4J4Pw&download=1" },
    { name: "Tata Articulated Dumper", type: "Articulated", image: "https://images.drivespark.com/img/2017/12/tata-motors-launch-heavy-duty-tipper-with-ultimaax-suspension-india-1-11-1512994710.jpg" },
    { name: "Komatsu HD465", type: "Rigid", image: "https://5.imimg.com/data5/WG/HQ/MY-21582120/komatsu-730e-rear-dump-truck-500x500.png" },
  ],
  mixer: [
    { name: "Transit Mixer 1", type: "Transit Mixer", image: "https://truckcdn.cardekho.com/in/ashok-leyland/2820-rmc/ashok-leyland-2820-rmc-18138.jpg?impolicy=resize&imwidth=420" },
    { name: "Self Loading Mixer 1", type: "Self Loading", image: "https://desimachines.com/wp-content/uploads/2025/08/desi-machines-conmat-cslm-4300-self-loading-concrete-mixer-features.jpg" },
    { name: "Reversible Drum Mixer", type: "Reversible Drum", image: "https://5.imimg.com/data5/ANDROID/Default/2023/9/342548979/QR/VM/VE/185815984/product-jpeg-500x500.jpg" },
  ],
  lorry: [
    { name: "Tata Open Body", type: "Open Body", image: "https://www.shutterstock.com/image-photo/jamshedpur-india-february-26-ashok-260nw-2304856783.jpg" },
    { name: "Mahindra Container", type: "Container", image: "https://www.cmv360.com/_next/image?url=https%3A%2F%2Fd1odgbsvvxl2qd.cloudfront.net%2Fsmall_gallery_1_big_6c116cbdf0.jpg&w=3840&q=100" },
    { name: "Ashok Leyland Tipper", type: "Tipper", image: "https://4.imimg.com/data4/AL/XM/IMOB-47670626/img_20180522_115142-jpg.jpg" },
  ],
};

const VehicleDetails = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  const [vehicles, setVehicles] = useState(allVehicles[category] || []);
  const [selectedFilter, setSelectedFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  const filters = ["All", ...Array.from(new Set(vehicles.map((v) => v.type)))];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const filteredVehicles = vehicles.filter((v) => {
    const matchesFilter = selectedFilter === "All" || v.type === selectedFilter;
    const matchesSearch = v.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <section className="min-h-screen pt-28 pb-20 px-6 container mx-auto max-w-6xl bg-black text-white transition-colors duration-500">
   
      <button
        onClick={() => navigate(-1)}
        className="mb-8 flex items-center gap-2 text-gray-300 hover:text-white transition-colors font-medium"
      >
        <ChevronLeft className="w-5 h-5" /> Back
      </button>

      <h1 className="text-4xl font-bold capitalize mb-6 text-white tracking-tight">
        {category} Collection
      </h1>

      <div className="relative mb-10 w-full md:w-1/3">
        <Search className="absolute left-3 top-3.5 text-gray-400 w-4 h-4" />
        <input
          type="text"
          placeholder={`Search ${category}...`}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 border border-neutral-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-white bg-neutral-900 text-white placeholder-gray-400"
        />
      </div>

      <div className="flex flex-wrap gap-3 mb-12">
        {filters.map((filter) => (
          <button
            key={filter}
            onClick={() => setSelectedFilter(filter)}
            className={`px-5 py-2 rounded-full border text-sm font-medium transition-all duration-300 ${
              selectedFilter === filter
                ? "bg-white text-black border-white shadow-lg"
                : "bg-neutral-900 text-gray-300 border-neutral-700 hover:bg-neutral-800"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {filteredVehicles.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVehicles.map((v, i) => (
            <div
              key={i}
              className="group rounded-3xl overflow-hidden border border-neutral-800 bg-neutral-900 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <img
                  src={v.image}
                  alt={v.name}
                  onError={(e) =>
                    (e.target.src =
                      'https://via.placeholder.com/600x400?text=Image+Unavailable')
                  }
                  className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold mb-1 text-white">
                  {v.name}
                </h3>
                <p className="text-gray-400 text-sm mb-4">
                  {v.type} {category} built for performance and comfort.
                </p>
                <button
                  onClick={() =>
                    navigate(`/vehicle/${i + 1}`, {
                      state: {
                        category,
                        name: v.name,
                        type: v.type,
                        rate: 2500 + i * 300,
                        image: v.image,
                        mileage: 15 + i * 2,
                      },
                    })
                  }
                  className="inline-block text-sm font-medium text-white hover:text-gray-300 transition"
                >
                  View Specifications →
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-gray-400 text-center">No vehicles found.</p>
      )}
    </section>
  );
};

export default VehicleDetails;
