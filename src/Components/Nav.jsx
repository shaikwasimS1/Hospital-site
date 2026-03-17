import React, { useState } from 'react'
import { ChevronDown, Menu, X } from "lucide-react"
import Button from './Button';

import { Link } from "react-router-dom"

const Nav = () => {
  const [open, setOpen] = useState(false)
  const [dropdown, setDropdown] = useState(false)
  const [surgeries, setSurgeries] = useState(false)

  return (
    <nav className="fixed w-full top-0 z-50 backdrop-blur-md bg-gradient-to-r from-blue-50  to-blue-500 shadow-md">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">

        <Link to={"/"}>

          <h1 className="text-2xl md:text-4xl  font-bold text-blue-600 tracking-wide cursor-pointer hover:scale-105 transition">
            practo
          </h1>
        </Link>

        <ul className="hidden md:flex items-center text-[13px] lg:text-[16px] gap-4 lg:gap-8 text-gray-700 font-medium" >
          <Link to={"/contact"}>
            <li className="group relative cursor-pointer">
              <span className="group-hover:text-blue-600 transition">
                Contact
              </span>
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </li>
          </Link>
          <Link to={"/Doctor"}>
            <li className="group relative cursor-pointer">
              <span className="group-hover:text-blue-600 transition">
                Doctors
              </span>
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </li>
          </Link>
          {/* Using Map Function */}
          {["Video Consult", "Lab Tests"].map(
            (item, i) => (

              <li key={i} className="group relative cursor-pointer">
                <span className="group-hover:text-blue-600 transition">
                  {item}
                </span>
                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
              </li>
            )

          )}

          {/* Dropdown */}
          <li
            className="relative cursor-pointer"
            onMouseEnter={() => setSurgeries(true)}
            onMouseLeave={() => setSurgeries(false)}
          >
            <div className="hover:text-blue-600 flex items-center">Surgeries
              <ChevronDown />
            </div>
            <div
              className={`absolute top-8 left-0 w-40 bg-white shadow-lg rounded-lg overflow-hidden transition-all duration-300 ${surgeries
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-3 pointer-events-none"
                }`}
            >
              <p className="px-4 py-2 hover:bg-gray-100">General Surg</p>
              <p className="px-4 py-2 hover:bg-gray-100">Orthopedic Surg</p>
            </div>
          </li>
          <li
            className="relative cursor-pointer"
            onMouseEnter={() => setDropdown(true)}
            onMouseLeave={() => setDropdown(false)}
          >
            <div className="hover:text-blue-600 flex items-center ">For Providers
              <ChevronDown />
            </div>
            <div
              className={`absolute top-8 left-0 w-40 bg-white shadow-lg rounded-lg overflow-hidden transition-all duration-300 ${dropdown
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-3 pointer-events-none"
                }`}
            >
              <p className="px-4 py-2 hover:bg-gray-100">Doctor Login</p>
              <p className="px-4 py-2 hover:bg-gray-100">Hospital Login</p>
            </div>
          </li>

          {/* BTN */}
          <Link to={"/Login"}>

            <Button
              className="border border-blue-600 px-4 py-1 rounded-md text-blue-900 hover:bg-blue-600 hover:text-white hover:scale-105 transition duration-300 shadow-sm"
              text=" Login / Signup"
            />
          </Link>
        </ul>

        {/* Three Line */}



        <div
          className="md:hidden cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <X size={28} className="text-gray-800 transition duration-300" />
          ) : (
            <Menu size={28} className="text-gray-800 transition duration-300" />
          )}
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white overflow-hidden transition-all duration-500 ${open ? "max-h-96" : "max-h-0"}`} >
        <ul className="flex flex-col px-6 py-4 gap-4 text-gray-700">
          <li className="group relative cursor-pointer">
            <Link to="/contact">
              <span className="group-hover:text-blue-600 transition">
                Contact
              </span>
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </li>
          <li className="group relative cursor-pointer">
            <Link to="/doctors">
              <span className="group-hover:text-blue-600 transition">
                Doctors
              </span>
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-600 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </li>
          {["Video Consult", "Lab Tests", "Surgeries"].map((navItem, i) => {
            return <li key={i}>{navItem}</li>
          })}
          <Link to={"/Login"}>
            <Button
              className="border border-blue-600 px-3 py-1  rounded-md hover:bg-blue-600 hover:text-white transition"
              text="Login / Signup"
            />
          </Link>

        </ul>
      </div>
    </nav>
  )
}
export default Nav
