import { MapPin, Search } from "lucide-react";
import { useState, useEffect } from "react";


const Hero = () => {
    const [focus, setFocus] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);

    const heroImages =[
  "https://images.unsplash.com/photo-1581595219315-a187dd40c322?w=3840&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=3840&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1582719471384-894fbb16e074?w=3840&q=80&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=3840&q=80&auto=format&fit=crop"
]

    // Auto-slide effect
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroImages.length);
        }, 5000)

        return () => clearInterval(interval);
    }, [heroImages.length]);

    const cards = [
        {
            title: "Instant Video Consultation",
            desc: "Connect within 60 secs",
            img: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=800&q=80",
        },
        {
            title: "Find Doctors Near You",
            desc: "Confirmed appointments",
            img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef",
        },
        {
            title: "Lab Tests",
            desc: "Safe and trusted lab tests",
            img: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=800&q=80"
        },
        {
            title: "Surgeries",
            desc: "Safe and trusted surgery centers",
           img: "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=800&q=80"
        }
    ]

    return (
        <>
            {/* Hero with sliding background */}
            <div className="relative min-h-[420px] md:min-h-[500px] flex items-center justify-center overflow-hidden">
                {heroImages.map((img, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100" : "opacity-0"
                            }`}
                    >
                        <img
                            src={img}
                            alt="hero background"
                            className="w-full h-full object-cover brightness-[0.75] scale-105"
                        />
                    </div>
                ))}


                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40" />

                {/* Search Bar - centered */}
                <div className="relative z-10 w-full max-w-4xl px-5 sm:px-8 mt-16 md:mt-0 mb-10">
                    <div className="text-center mb-8 md:mb-12">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white drop-shadow-lg">
                            Your Health, Our Priority
                        </h1>
                        <p className="mt-3 text-lg text-white/90 drop-shadow-md">
                            Book doctors, consultations, tests & more — instantly
                        </p>
                    </div>

                    <div
                        className={`flex w-full bg-white/95 backdrop-blur-sm border rounded-xl overflow-hidden shadow-xl transition-all duration-300 ${focus ? "border-blue-500 shadow-2xl scale-[1.02]" : "border-gray-200"
                            }`}
                    >
                        <div className="flex items-center gap-2 px-5 bg-gray-50/80 border-r">
                            <MapPin className="text-blue-600" size={20} />
                            <input
                                type="text"
                                defaultValue="Kotagiri"
                                className="outline-none bg-transparent text-sm w-28 md:w-36 font-medium"
                            />
                        </div>

                        <div className="flex items-center gap-3 px-5 flex-1">
                            <Search className="text-gray-500" size={20} />
                            <input
                                type="text"
                                placeholder="Search doctors, clinics, hospitals..."
                                className="w-full outline-none text-base py-4 placeholder:text-gray-500"
                                onFocus={() => setFocus(true)}
                                onBlur={() => setFocus(false)}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Cards Section */}
            <div className="max-w-7xl mx-auto px-6 -mt-16 md:-mt-24 relative z-10">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {cards.map((card, i) => (
                        <div
                            key={i}
                            className=" bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl group"
                        >
                            <div className="overflow-hidden">
                                <img
                                    src={card.img}
                                    alt={card.title}
                                    className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <div className="p-5">
                                <h3 className="font-semibold text-lg text-gray-800 group-hover:text-blue-700 transition-colors">
                                    {card.title}
                                </h3>
                                <p className="text-sm text-gray-600 mt-1.5">{card.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};

export default Hero;

