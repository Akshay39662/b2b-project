// client/src/pages/OrderConfirmationPage.js
import React from 'react';
import { Link } from 'react-router-dom';

const OrderConfirmationPage = () => {
    return (
        <div className="text-center p-10 max-w-2xl mx-auto">
            <div className="bg-white p-8 rounded-lg shadow-md">
                <svg className="h-16 w-16 text-green-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h1 className="text-3xl font-bold text-gray-900">Thank you for your order!</h1>
                <p className="mt-4 text-lg text-gray-600">
                    Your order has been placed successfully. A confirmation email will be sent to you shortly.
                </p>
                <p className="mt-2 text-gray-500">
                    Your Order ID is: <span className="font-mono">#12345-ABCDE</span>
                </p>
                <Link to="/" className="mt-8 inline-block bg-indigo-600 text-white py-3 px-6 rounded-md hover:bg-indigo-700">
                    Continue Shopping
                </Link>
            </div>
        </div>
    );
};

export default OrderConfirmationPage;
