import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Button from "./Button";
import { ChevronLeft, ChevronRight, User } from "lucide-react";

const HealthCarousel = () => {

    // Testimonials
    const data = [
        {
            text: "Very helpful. Far easier than doing same things on computer.",
            name: "Amit Sharma",
        },
        {
            text: "Great experience. Doctors are very friendly.",
            name: "Rahul Verma",
        },
        {
            text: "Easy to use and saves a lot of time.",
            name: "Sneha Patel",
        },
    ];

    const [index, setIndex] = useState(0);

    const nextSlide = () => {
        setIndex((prev) => (prev + 1) % data.length);
    };

    const prevSlide = () => {
        setIndex((prev) => (prev - 1 + data.length) % data.length);
    };

    //Auto slide
    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="max-w-7xl mx-auto mt-16 p-5">

            {/* Header */}
            <div className="text-center mb-10">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                    Consult top doctors online
                </h2>
                <p className="text-gray-600">
                    Private consultations with verified doctors
                </p>

                <Button
                    text="View All Specialties"
                    className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
                />
            </div>
        <section className="bg-gray-100 py-16 px-6 md:px-20">
      <div className="grid md:grid-cols-3 gap-10 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Read top articles from <br /> health experts
          </h2>

          <p className="text-gray-600 mb-6">
            Health articles that keep you informed about good health
            practices and achieve your goals.
          </p>

          <Button
            className="bg-[#14bef0] text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-600 transition"
            text={" See all articles"}
          />
          
        </motion.div>

        {/* Card 1 */}
        <motion.div
          className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          whileHover={{ scale: 1.05 }}
        >
          <img
            src="https://images.unsplash.com/photo-1584515933487-779824d29309"
            alt="doctor"
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <p className="text-xs text-blue-500 font-semibold mb-2">
              CORONAVIRUS
            </p>
            <h3 className="font-semibold text-gray-800 mb-2">
              12 Coronavirus Myths and Facts That You Should Be Aware Of
            </h3>
            <p className="text-sm text-gray-500">Dr. Diana Borgio</p>
          </div>
        </motion.div>

        {/* Card 2 */}
        <motion.div
          className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          whileHover={{ scale: 1.05 }}
        >
          <img
            src="https://images.unsplash.com/photo-1498837167922-ddd27525d352"
            alt="food"
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <p className="text-xs text-green-500 font-semibold mb-2">
              VITAMINS AND SUPPLEMENTS
            </p>
            <h3 className="font-semibold text-gray-800 mb-2">
              Eating Right to Build Immunity Against Cold and Viral Infections
            </h3>
            <p className="text-sm text-gray-500">Dr. Diana Borgio</p>
          </div>
        </motion.div>

      </div>
    </section>
            {/* ✅ TESTIMONIAL */}
            <div className="bg-gray-100 py-12 relative rounded-xl">

                <h2 className="text-center text-xl md:text-5xl font-bold mb-6">
                    What our users have to say
                </h2>

                <div className="max-w-2xl mx-auto text-center px-4 relative overflow-hidden">

                    {/* Slider */}
                    <div
                        className="flex transition-transform duration-500"
                        style={{ transform: `translateX(-${index * 100}%)` }}
                    >
                        {data.map((item, i) => (
                            <div key={i} className="min-w-full px-4">
                                <p className="text-gray-700 text-lg">
                                    {item.text}
                                </p>

                                <div className="mt-4 flex justify-center items-center gap-2">

                                    {/* User Icon */}
                                    <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
                                        <User size={16} />
                                    </div>

                                    <span className="text-sm font-medium">{item.name}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Left Arrow */}
                    <Button
                        onClick={prevSlide}
                        className="absolute left-0 top-1/2 -translate-y-1/2 p-2 bg-white rounded-full shadow hover:bg-gray-200 transition"
                        icon={<ChevronLeft size={20} />}
                    />
               {/* Right Arrow */}
                    <Button
                        onClick={nextSlide}
                        className="absolute right-0 top-1/2 -translate-y-1/2 p-2 bg-white rounded-full shadow hover:bg-gray-200 transition"
                        icon={<ChevronRight size={20} />}
                    />
                    {/* Dots */}
                    <div className="flex justify-center mt-4 gap-2">
                        {data.map((_, i) => (
                            <div
                                key={i}
                                onClick={() => setIndex(i)}
                                className={`w-2 h-2 rounded-full cursor-pointer ${index === i ? "bg-green-500" : "bg-gray-400"
                                    }`}
                            />
                        ))}
                    </div>

                </div>
            </div>

        </div>
    );
}

export default HealthCarousel;