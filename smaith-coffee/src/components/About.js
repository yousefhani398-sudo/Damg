import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-amber-900 mb-8">About Smaith Coffee</h2>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg text-gray-700 mb-6">
                At Smaith Coffee, we believe that great coffee starts with great beans.
                Our passionate team of coffee experts travels the world to source the finest
                arabica beans from sustainable farms.
              </p>
              <p className="text-lg text-gray-700 mb-6">
                Each cup is crafted with precision, from our signature espresso blends to
                our seasonal specialty drinks. We're not just serving coffee – we're creating
                moments of joy and connection.
              </p>
              <p className="text-lg text-gray-700">
                Join us in our cozy space or take our beans home to brew your perfect cup.
                Every sip tells a story of quality, care, and passion.
              </p>
            </div>
            <div className="bg-amber-100 p-8 rounded-lg">
              <h3 className="text-2xl font-semibold text-amber-900 mb-4">Our Values</h3>
              <ul className="text-left space-y-3 text-gray-700">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mr-3"></span>
                  Sustainable sourcing practices
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mr-3"></span>
                  Expert roasting techniques
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mr-3"></span>
                  Community-focused approach
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-amber-600 rounded-full mr-3"></span>
                  Quality over quantity
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;