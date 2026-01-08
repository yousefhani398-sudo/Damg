import React from 'react';

const Hero = () => {
  const scrollToMenu = () => {
    const element = document.getElementById('menu');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-900 via-amber-800 to-amber-900">
      {/* Background overlay for better text readability */}
      <div className="absolute inset-0 bg-black bg-opacity-30"></div>

      <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Welcome to
          <span className="block text-amber-200">Smaith Coffee</span>
        </h1>

        <p className="text-xl md:text-2xl mb-8 text-amber-100 leading-relaxed">
          Experience the perfect blend of premium coffee, exceptional service,
          and a warm atmosphere that feels like home.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={scrollToMenu}
            className="bg-amber-600 hover:bg-amber-500 text-white font-semibold py-4 px-8 rounded-lg text-lg transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            View Our Menu
          </button>

          <button
            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
            className="bg-transparent border-2 border-amber-400 hover:bg-amber-400 text-amber-100 hover:text-amber-900 font-semibold py-4 px-8 rounded-lg text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Find Us
          </button>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
            <div className="text-3xl mb-2">☕</div>
            <h3 className="text-lg font-semibold mb-2">Premium Beans</h3>
            <p className="text-sm text-amber-200">Sourced from the finest coffee regions worldwide</p>
          </div>

          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
            <div className="text-3xl mb-2">👨‍🍳</div>
            <h3 className="text-lg font-semibold mb-2">Expert Baristas</h3>
            <p className="text-sm text-amber-200">Trained professionals crafting your perfect cup</p>
          </div>

          <div className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6">
            <div className="text-3xl mb-2">🏠</div>
            <h3 className="text-lg font-semibold mb-2">Cozy Atmosphere</h3>
            <p className="text-sm text-amber-200">A warm, inviting space for work and relaxation</p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-amber-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;