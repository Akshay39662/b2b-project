// client/src/components/products/ProductCard.js
import React, { useContext } from 'react';
import CartContext from '../../context/CartContext';

const ProductCard = ({ product }) => {
  const { addItem } = useContext(CartContext);

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
      <div className="p-6 flex-grow">
        <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
        <p className="mt-2 text-sm text-gray-600">{product.description}</p>
      </div>
      <div className="p-6 bg-gray-50 flex items-center justify-between">
        <span className="text-xl font-bold text-gray-900">
          ₹{product.price.toLocaleString('en-IN')}
        </span>
        <button 
          onClick={() => addItem(product)}
          className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-300">
          Add to Cart
        </button>
      </div>
    </div>
  );
  };

export default ProductCard;
 