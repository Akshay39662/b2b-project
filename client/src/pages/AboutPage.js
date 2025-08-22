// client/src/pages/AboutPage.js
import React from 'react';

const AboutPage = () => {
  return (
    <div className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">Our Story</h2>
          <p className="mt-2 text-3xl font-extrabold text-gray-900 tracking-tight sm:text-4xl">
            The Partner Behind Every Great Meal
          </p>
          <p className="mt-5 max-w-prose mx-auto text-xl text-gray-500">
            KitchenFlow Solutions was founded in 2010 with a simple mission: to provide restaurant owners with the most reliable, efficient, and durable kitchen machinery on the market. We understand that your kitchen is the engine of your business, and we're dedicated to keeping it running smoothly.
          </p>
        </div>
        <div className="mt-20">
            <div className="lg:text-center">
                <h3 className="text-2xl text-indigo-600 font-semibold tracking-wide uppercase">Our Values</h3>
            </div>
            <dl className="mt-10 space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
                <div className="relative">
                    <dt>
                        <p className="text-lg leading-6 font-medium text-gray-900">Quality First</p>
                    </dt>
                    <dd className="mt-2 text-base text-gray-500">
                        We source only the highest-grade materials and partner with world-class engineers to build equipment that lasts.
                    </dd>
                </div>
                <div className="relative">
                    <dt>
                        <p className="text-lg leading-6 font-medium text-gray-900">Customer Partnership</p>
                    </dt>
                    <dd className="mt-2 text-base text-gray-500">
                        Your success is our success. We work with you to find the perfect solutions and provide support long after the sale.
                    </dd>
                </div>
            </dl>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
