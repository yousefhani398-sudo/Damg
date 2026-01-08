import React from 'react';

const Menu = () => {
  const menuItems = [
    {
      category: "Espresso Drinks",
      items: [
        { name: "Espresso", price: "$3.50", description: "Rich, bold shot of our signature espresso" },
        { name: "Americano", price: "$4.00", description: "Espresso diluted with hot water" },
        { name: "Cappuccino", price: "$4.75", description: "Espresso with steamed milk and foam" },
        { name: "Latte", price: "$5.00", description: "Espresso with steamed milk and light foam" },
        { name: "Mocha", price: "$5.50", description: "Chocolate and espresso with steamed milk" }
      ]
    },
    {
      category: "Specialty Drinks",
      items: [
        { name: "Cold Brew", price: "$4.50", description: "Smooth, cold-brewed coffee served over ice" },
        { name: "Nitro Cold Brew", price: "$5.00", description: "Cold brew infused with nitrogen for creamy texture" },
        { name: "Iced Latte", price: "$5.25", description: "Chilled latte served over ice" },
        { name: "Matcha Latte", price: "$5.75", description: "Premium matcha with steamed milk" },
        { name: "Chai Tea Latte", price: "$5.25", description: "Spiced chai tea with steamed milk" }
      ]
    },
    {
      category: "Pastries & Snacks",
      items: [
        { name: "Croissant", price: "$3.50", description: "Buttery, flaky French pastry" },
        { name: "Blueberry Muffin", price: "$3.75", description: "Fresh baked muffin with blueberries" },
        { name: "Chocolate Chip Cookie", price: "$2.50", description: "Classic chocolate chip cookie" },
        { name: "Avocado Toast", price: "$8.00", description: "Smashed avocado on artisanal bread" },
        { name: "Breakfast Sandwich", price: "$9.50", description: "Egg, cheese, and bacon on a croissant" }
      ]
    }
  ];

  return (
    <section id="menu" className="py-16 bg-amber-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-amber-900 mb-4">Our Menu</h2>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Discover our carefully curated selection of premium coffees, specialty drinks,
            and delicious pastries. Each item is made with the finest ingredients.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-2xl font-semibold text-amber-900 mb-6 border-b border-amber-200 pb-2">
                {category.category}
              </h3>
              <div className="space-y-4">
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{item.name}</h4>
                      <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                    </div>
                    <span className="font-semibold text-amber-900 ml-4">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">
            *Prices may vary by location. All drinks can be customized with dairy alternatives.
          </p>
          <button className="bg-amber-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-800 transition-colors shadow-lg">
            Order Online
          </button>
        </div>
      </div>
    </section>
  );
};

export default Menu;