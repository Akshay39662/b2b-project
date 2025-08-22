// client/src/pages/CheckoutPage.js
import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import CartContext from '../context/CartContext';
import AuthContext from '../context/AuthContext';

const CheckoutPage = () => {
    const { cartItems, clearCart } = useContext(CartContext); // Get clearCart function
    const { userInfo } = useContext(AuthContext);
    const navigate = useNavigate();

    const [step, setStep] = useState(1);
    const [billingAddress, setBillingAddress] = useState({
        companyName: userInfo?.companyName || '',
        contactPerson: userInfo?.name || '',
        address: '', city: '', postalCode: '', country: '',
    });
    const [paymentMethod, setPaymentMethod] = useState('Credit Card');
    const [error, setError] = useState('');

    const subtotal = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0);
    const taxes = subtotal * 0.18;
    const totalPrice = subtotal + taxes;

    const submitHandler = async (e) => {
        e.preventDefault();
        if (!userInfo) {
            navigate('/login');
            return;
        }

        const order = {
            orderItems: cartItems.map(item => ({...item, product: item._id })),
            billingAddress,
            paymentMethod,
            totalPrice: totalPrice,
        };

        try {
            const res = await fetch('/api/orders', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${userInfo.token}`,
                },
                body: JSON.stringify(order),
            });
            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.message || 'Could not place order');
            }
            clearCart(); // Clear the cart on success
            navigate('/confirmation');
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-8">Checkout</h1>
            {error && <p className="text-red-500 bg-red-100 p-3 rounded-md mb-4">{error}</p>}
            <form onSubmit={submitHandler} className="bg-white p-8 rounded-lg shadow-md">
                {/* Step 1: Billing Information */}
                {step === 1 && (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Billing Information</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input type="text" name="companyName" placeholder="Company Name" value={billingAddress.companyName} onChange={e => setBillingAddress({...billingAddress, companyName: e.target.value})} className="p-2 border rounded-md" required />
                            <input type="text" name="contactPerson" placeholder="Contact Person" value={billingAddress.contactPerson} onChange={e => setBillingAddress({...billingAddress, contactPerson: e.target.value})} className="p-2 border rounded-md" required />
                            <input type="text" name="address" placeholder="Street Address" value={billingAddress.address} onChange={e => setBillingAddress({...billingAddress, address: e.target.value})} className="p-2 border rounded-md md:col-span-2" required />
                            <input type="text" name="city" placeholder="City" value={billingAddress.city} onChange={e => setBillingAddress({...billingAddress, city: e.target.value})} className="p-2 border rounded-md" required />
                            <input type="text" name="postalCode" placeholder="Postal Code" value={billingAddress.postalCode} onChange={e => setBillingAddress({...billingAddress, postalCode: e.target.value})} className="p-2 border rounded-md" required />
                            <input type="text" name="country" placeholder="Country" value={billingAddress.country} onChange={e => setBillingAddress({...billingAddress, country: e.target.value})} className="p-2 border rounded-md" required />
                        </div>
                        <button type="button" onClick={() => setStep(2)} className="mt-6 w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700">Continue to Payment</button>
                    </div>
                )}
                {/* Step 2: Payment Method */}
                {step === 2 && (
                    <div>
                        <h2 className="text-2xl font-bold mb-4">Payment Method</h2>
                        <div className="space-y-4">
                            <label className="flex items-center p-4 border rounded-md"><input type="radio" name="paymentMethod" value="Credit Card" checked={paymentMethod === 'Credit Card'} onChange={(e) => setPaymentMethod(e.target.value)} className="mr-4" /><span>Credit Card (Simulated)</span></label>
                            <label className="flex items-center p-4 border rounded-md"><input type="radio" name="paymentMethod" value="Purchase Order" checked={paymentMethod === 'Purchase Order'} onChange={(e) => setPaymentMethod(e.target.value)} className="mr-4" /><span>Purchase Order</span></label>
                            <label className="flex items-center p-4 border rounded-md"><input type="radio" name="paymentMethod" value="30-Day Net" checked={paymentMethod === '30-Day Net'} onChange={(e) => setPaymentMethod(e.target.value)} className="mr-4" /><span>Deferred Payment (30 Days)</span></label>
                        </div>
                         <div className="flex justify-between mt-6">
                            <button type="button" onClick={() => setStep(1)} className="bg-gray-300 text-gray-800 py-2 px-6 rounded-md hover:bg-gray-400">Back</button>
                            <button type="button" onClick={() => setStep(3)} className="bg-indigo-600 text-white py-2 px-6 rounded-md hover:bg-indigo-700">Review Order</button>
                        </div>
                    </div>
                )}
                {/* Step 3: Review Order */}
                {step === 3 && (
                     <div>
                        <h2 className="text-2xl font-bold mb-4">Review Your Order</h2>
                        <div className="border p-4 rounded-md">
                            <h3 className="font-semibold mb-2">Billing To:</h3>
                            <p>{billingAddress.companyName}, {billingAddress.contactPerson}</p>
                            <p>{billingAddress.address}, {billingAddress.city}, {billingAddress.postalCode}</p>
                            <h3 className="font-semibold mt-4 mb-2">Payment Method:</h3>
                            <p>{paymentMethod}</p>
                            <h3 className="font-semibold mt-4 mb-2">Order Total:</h3>
                            <p className="text-xl font-bold">₹{totalPrice.toLocaleString('en-IN')}</p>
                        </div>
                         <div className="flex justify-between mt-6">
                            <button type="button" onClick={() => setStep(2)} className="bg-gray-300 text-gray-800 py-2 px-6 rounded-md hover:bg-gray-400">Back</button>
                            <button type="submit" className="bg-green-600 text-white py-2 px-6 rounded-md hover:bg-green-700">Place Order</button>
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
};

export default CheckoutPage;
