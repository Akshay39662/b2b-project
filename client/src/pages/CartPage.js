// client/src/pages/CartPage.js
import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import CartContext from '../context/CartContext';

const CartPage = () => {
    const { cartItems, removeItem, updateQuantity } = useContext(CartContext);

    const subtotal = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);
    const taxes = subtotal * 0.18; // Example 18% tax
    const total = subtotal + taxes;

    return (
        <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Your Cart</h1>
            {cartItems.length === 0 ? (
                <p>Your cart is empty. <Link to="/catalogue" className="text-indigo-600">Go Shopping</Link></p>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2">
                        {cartItems.map(item => (
                            <div key={item._id} className="flex items-center justify-between bg-white p-4 rounded-lg shadow-md mb-4">
                                <div>
                                    <h2 className="text-lg font-semibold">{item.name}</h2>
                                    <p className="text-gray-600">₹{item.price.toLocaleString('en-IN')}</p>
                                </div>
                                <div className="flex items-center">
                                    <input
                                        type="number"
                                        min="1"
                                        value={item.qty}
                                        onChange={(e) => updateQuantity(item._id, e.target.value)}
                                        className="w-16 text-center border rounded-md mx-4"
                                    />
                                    <button onClick={() => removeItem(item._id)} className="text-red-500 hover:text-red-700">
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
                        <div className="flex justify-between mb-2">
                            <span>Subtotal</span>
                            <span>₹{subtotal.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between mb-4">
                            <span>Taxes (18%)</span>
                            <span>₹{taxes.toLocaleString('en-IN')}</span>
                        </div>
                        <div className="flex justify-between font-bold text-xl border-t pt-4">
                            <span>Total</span>
                            <span>₹{total.toLocaleString('en-IN')}</span>
                        </div>
                        <Link to="/checkout" className="mt-6 w-full text-center block bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700">
                            Proceed to Checkout
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartPage;
