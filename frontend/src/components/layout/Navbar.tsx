import React from 'react';
import Image from 'next/image';
import taltechLogo from '../../app/assets/TalTech-Logo.png';

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between bg-white w-full px-8 py-4 shadow">
      {/* Left: Logo + Marketplace */}
      <div className="flex items-center">
        <Image 
          src={taltechLogo}
          width={40}
          height={40}
          alt="TalTech Logo"
        />
        <h2 className="ml-2 font-bold text-2xl">Marketplace</h2>
      </div>

      {/* Center: Search bar with icon */}
      <div className="flex items-center bg-white rounded border px-4 py-2 w-[400px]">
        {/* Search icon SVG */}
        <svg className="w-5 h-5 text-gray-400 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35m0 0A7.5 7.5 0 104.5 4.5a7.5 7.5 0 0012.15 12.15z"></path></svg>
        <input type="text" className="outline-none w-full" placeholder="Search products..." />
      </div>

      {/* Right: Sign In button */}
      <div>
        <button className="bg-pink-500 hover:bg-pink-600 text-white font-semibold px-6 py-2 rounded">Sign In</button>
      </div>
    </nav>
  )
}

export default Navbar;
