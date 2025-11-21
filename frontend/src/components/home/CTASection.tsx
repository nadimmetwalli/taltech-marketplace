import React from 'react';

const CTASection = () => {
  return (
    <section className="py-24 px-4 bg-gradient-to-r from-pink-100 via-pink-50 to-pink-100">
      <div className="max-w-4xl mx-auto text-center">
        {/* Heading */}
        <h3 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          Ready to Get Started?
        </h3>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-700 mb-10">
          Join the TalTech community and start buying and selling today!
        </p>

        {/* CTA Button */}
        <button className="bg-pink-600 hover:bg-pink-700 text-white font-bold text-lg px-10 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
          Create Your Account
        </button>
      </div>
    </section>
  );
}

export default CTASection;