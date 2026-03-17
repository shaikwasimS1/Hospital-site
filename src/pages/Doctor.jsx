import { Star, MapPin } from "lucide-react";
import Nav from "../Components/Nav";
import Footer from "../Components/Footer";
import Button from "../Components/Button";
import {Link} from "react-router-dom"

const Doctor = () => {
  const doctors = [
    {
      id: 1,
      name: "Dr. John Smith",
      specialty: "Cardiologist",
      experience: "10 years",
      rating: 4.8,
      location: "Chennai",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80&auto=format&fit=crop",
    },
   
    {
      id: 2,
      name: "Dr. Rahul Verma",
      specialty: "Orthopedic",
      experience: "12 years",
      rating: 4.9,
      location: "Hyderabad",
      image:
        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&q=80&auto=format&fit=crop",
    },
    {
      id: 3,
      name: "Dr. Anjali Mehta",
      specialty: "Pediatrician",
      experience: "8 years",
      rating: 4.7,
      location: "Mumbai",
      image:
        "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800&q=80&auto=format&fit=crop",
    },
    {
      id: 4,
      name: "Dr. Rahul Verma",
      specialty: "Orthopedic",
      experience: "12 years",
      rating: 4.9,
      location: "Hyderabad",
      image:
        "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=800&q=80&auto=format&fit=crop",
    },
  ];

  return (
    <>
      <Nav />

      <div className="min-h-screen bg-gray-50/70 pt-20 pb-16 px-5 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 text-center tracking-tight">
            Find Your Doctor
          </h1>
          <p className="text-lg text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            Connect with experienced specialists across India for personalized care
          </p>

          {/* Doctor Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {doctors.map((doc) => (
              <div
                key={doc.id}
                className="
                  group bg-white rounded-2xl shadow-lg overflow-hidden
                  transition-all duration-500 ease-out
                  hover:shadow-2xl hover:-translate-y-3
                  border border-gray-100
                "
              >
                {/* Image + overlay effect */}
                <div className="relative overflow-hidden h-64">
                  <img
                    src={doc.image}
                    alt={doc.name}
                    className="
                      w-full h-full object-cover
                      transition-transform duration-700 ease-out
                      group-hover:scale-110
                    "
                  />
                  {/* Subtle overlay gradient on hover */}
                  <div className="
                    absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent
                    opacity-0 group-hover:opacity-100 transition-opacity duration-500
                  " />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                    {doc.name}
                  </h2>

                  <p className="text-blue-600 font-medium text-sm mt-1">
                    {doc.specialty}
                  </p>

                  <div className="mt-4 space-y-2 text-sm text-gray-600">
                    <p>{doc.experience} experience</p>

                    <div className="flex items-center gap-1.5">
                      <Star size={16} className="text-yellow-500 fill-yellow-500" />
                      <span className="font-medium text-gray-800">{doc.rating}</span>
                    </div>

                    <div className="flex items-center gap-1.5 text-gray-600">
                      <MapPin size={16} />
                      <span>{doc.location}</span>
                    </div>
                  </div>

                  {/* Button with nice hover effect */}
                  <Link to={"/contact"}>
                  
                  <Button
                  text={" Book Appointment"}
                    className="
                      mt-6 w-full py-3 px-6 rounded-xl font-medium
                      bg-gradient-to-r from-blue-600 to-blue-700
                      text-white shadow-md
                      hover:from-blue-700 hover:to-blue-800
                      hover:shadow-lg hover:scale-[1.02]
                      transition-all duration-300 active:scale-[0.98]
                    "
                  />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default Doctor;