import React, { useState } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-amber-900 text-white shadow-lg fixed w-full z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold">
          Smaith Coffee
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          <button onClick={() => scrollToSection('hero')} className="hover:text-amber-200 transition-colors">Home</button>
          <button onClick={() => scrollToSection('about')} className="hover:text-amber-200 transition-colors">About</button>
          <button onClick={() => scrollToSection('menu')} className="hover:text-amber-200 transition-colors">Menu</button>
          <button onClick={() => scrollToSection('contact')} className="hover:text-amber-200 transition-colors">Contact</button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
          </svg>
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-amber-800 py-4">
          <div className="container mx-auto px-4 flex flex-col space-y-4">
            <button onClick={() => scrollToSection('hero')} className="text-left hover:text-amber-200 transition-colors">Home</button>
            <button onClick={() => scrollToSection('about')} className="text-left hover:text-amber-200 transition-colors">About</button>
            <button onClick={() => scrollToSection('menu')} className="text-left hover:text-amber-200 transition-colors">Menu</button>
            <button onClick={() => scrollToSection('contact')} className="text-left hover:text-amber-200 transition-colors">Contact</button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;