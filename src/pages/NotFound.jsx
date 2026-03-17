import { Link } from "react-router-dom";
import React from 'react'

const NotFound = () => {
  return (
    <>
          <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-4">
      
      {/* 404 Text */}
      <h1 className="text-7xl font-extrabold text-blue-600 mb-4">
        404
      </h1>

      {/* Message */}
      <h2 className="text-2xl font-semibold text-gray-800 mb-2">
        Page Not Found
      </h2>

      <p className="text-gray-600 mb-6 text-center max-w-md">
        Sorry, the page you are looking for doesn’t exist or has been moved.
      </p>

      {/* Button */}
      <Link to="/">
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg shadow-md hover:bg-blue-700 transition">
          Go Home
        </button>
      </Link>

    </div>
    </>
  )
}

export default NotFound



