import React from 'react';
import taltechLogo from '../../app/assets/TalTech-Logo.png';
import product1 from '../../app/assets/product1.png';
import product2 from '../../app/assets/product2.jpg';
import product3 from '../../app/assets/product3.png';
import product4 from '../../app/assets/product4.png';
import product5 from '../../app/assets/product5.png';
import product6 from '../../app/assets/product6.png';
import Image from 'next/image';

const HeroSection = () => {

  const productImages = [
    product1,
    product2,
    product3,
    product4,
    product5,
    product6,
  ]
  return (
    <section className='min-h-screen flex flex-col items-center justify-center px-4 py-20 bg-gradient-to-b from-pink-50 via-pink-25 to-white'>
      <div className="text-center max-w-5xl">
        {/* Logo */}
        <div className="mb-12">
          <Image 
            src={taltechLogo} 
            alt="TalTech Logo" 
            width={200} 
            height={80}
            className="mx-auto"
            priority
          />
        </div>

        {/* Main Heading */}
        <h2 className="text-6xl md:text-7xl font-black mb-6 leading-tight">
          <span className="text-black">Connect, Trade,</span>
          <br />
          <span className="text-pink-600 whitespace-nowrap">Supercharge Your Campus Life</span>
        </h2>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          All-in-one platform to buy, sell, and discover — faster and smarter within the TalTech community
        </p>

        {/* CTA Button */}
        <button className="bg-pink-600 hover:bg-pink-700 text-white font-bold text-lg px-8 py-4 rounded-lg transition-colors duration-200 shadow-lg inline-flex items-center gap-2">
          Get Started for Free
          <svg 
            className="w-5 h-5" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M17 8l4 4m0 0l-4 4m4-4H3" 
            />
          </svg>
        </button>
      </div>

      {/*Product Slideshow*/}
      <div className="mt-16 w-full overflow-hidden">
        <div className="flex gap-6 animate-scroll">
          {/*First set of images*/}
          {productImages.map((image, index) => (
            <div
              key={`first-${index}`}
              className='flex-shrink-0 w-64 h-64 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300'
              >

              <Image
                src={image}
                alt={`Product ${index + 1}`}
                width={256}
                height={256}
                className='object-cover w-full h-full'
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;