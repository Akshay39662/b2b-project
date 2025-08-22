// client/src/pages/HomePage.js
import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  // These categories now match the full catalogue
  const categories = [
    { name: 'Cooking', imageUrl: 'https://placehold.co/600x400/FFC107/000000?text=Cooking', description: 'Ranges, ovens, fryers, and griddles.' },
    { name: 'Refrigeration', imageUrl: 'https://placehold.co/600x400/03A9F4/FFFFFF?text=Refrigeration', description: 'Freezers, coolers, and ice machines.' },
    { name: 'Preparation', imageUrl: 'https://placehold.co/600x400/4CAF50/FFFFFF?text=Preparation', description: 'Mixers, slicers, and food processors.' },
    { name: 'Warewashing', imageUrl: 'https://placehold.co/600x400/9E9E9E/FFFFFF?text=Warewashing', description: 'Dishwashers, sinks, and disposals.' },
    { name: 'Beverage', imageUrl: 'https://placehold.co/600x400/E91E63/FFFFFF?text=Beverage', description: 'Coffee brewers, blenders, and juicers.' },
    { name: 'Storage', imageUrl: 'https://placehold.co/600x400/607D8B/FFFFFF?text=Storage', description: 'Shelving, cabinets, and work tables.' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <div className="relative bg-gray-800 text-white text-center py-20 md:py-32">
        <div 
          className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-40" 
          style={{ backgroundImage: "url('https://placehold.co/1920x1080/333333/ffffff?text=Professional+Kitchen')" }}>
        </div>
        <div className="relative z-10">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">Equip Your Culinary Success</h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto">Providing top-tier, reliable machinery to power the heart of your restaurant.</p>
          <Link to="/catalogue" className="mt-8 inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-lg text-lg transition duration-300">
            Explore Our Full Catalogue
          </Link>
        </div>
      </div>

      {/* Browse by Category Section */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center">Browse by Category</h2>
          <div className="mt-12 grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map(category => (
              <Link to={`/catalogue?category=${category.name}`} key={category.name} className="group block">
                <div className="relative rounded-lg overflow-hidden shadow-lg transform group-hover:scale-105 transition-transform duration-300">
                  <img className="w-full h-64 object-cover" src={category.imageUrl} alt={category.name} />
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col items-center justify-center p-4">
                    <h3 className="text-2xl font-bold text-white">{category.name}</h3>
                    <p className="mt-2 text-sm text-gray-200">{category.description}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold text-gray-900">Why KitchenFlow Solutions?</h2>
            <p className="mt-4 text-lg text-gray-600">Built for durability, designed for efficiency.</p>
          </div>
          <div className="mt-12 grid gap-10 sm:grid-cols-1 md:grid-cols-3">
            {/* Feature 1 */}
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white mx-auto">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="mt-5 text-lg font-medium text-gray-900">Unmatched Durability</h3>
              <p className="mt-2 text-base text-gray-500">Our machines are built to withstand the rigors of a high-volume professional kitchen.</p>
            </div>
            {/* Feature 2 */}
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white mx-auto">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.096 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              </div>
              <h3 className="mt-5 text-lg font-medium text-gray-900">Peak Performance</h3>
              <p className="mt-2 text-base text-gray-500">Engineered for maximum output and energy efficiency, saving you time and money.</p>
            </div>
            {/* Feature 3 */}
            <div className="text-center p-6 bg-white rounded-lg shadow-md">
              <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white mx-auto">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="mt-5 text-lg font-medium text-gray-900">24/7 Expert Support</h3>
              <p className="mt-2 text-base text-gray-500">Our dedicated support team is always available to ensure your kitchen never stops.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action Section */}
      <div className="bg-indigo-700">
        <div className="max-w-2xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
            <span className="block">Ready to upgrade your kitchen?</span>
          </h2>
          <p className="mt-4 text-lg leading-6 text-indigo-200">
            Let our experts help you find the perfect equipment to fit your needs.
          </p>
          <Link to="/contact" className="mt-8 w-full inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-indigo-50 sm:w-auto transition duration-300">
            Contact Sales
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
