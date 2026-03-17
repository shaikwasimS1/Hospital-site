import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import {Link} from "react-router-dom"

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6 px-6 md:px-20">
      
      <div className="grid md:grid-cols-4 gap-10">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">HealthCare</h2>
          <p className="text-sm leading-relaxed">
            Providing trusted health articles and expert advice to help you live better.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li className="hover:text-blue-400 transition duration-300">
              Home
            </li>
            {["Articles", "About", "Contact"].map((item) => (
              <li key={item}>
                <a
                  href="#"
                  className="hover:text-blue-400 transition duration-300"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h3 className="text-white font-semibold mb-4">Services</h3>
          <ul className="space-y-2">
            {["Health Tips", "Nutrition", "Fitness", "Consultation"].map(
              (item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="hover:text-blue-400 transition duration-300"
                  >
                    {item}
                  </a>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-white font-semibold mb-4">Follow Us</h3>

          <div className="flex space-x-4">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
              <div
                key={i}
                className="bg-gray-800 p-3 rounded-full cursor-pointer 
                           hover:bg-blue-500 hover:scale-110 
                           transition duration-300"
              >
                <Icon size={18} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm">
        © {new Date().getFullYear()} HealthCare. All rights reserved.
      </div>
    </footer>
  );
}