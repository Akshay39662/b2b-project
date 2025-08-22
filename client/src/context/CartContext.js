// client/src/context/CartContext.js
import React, { createContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    // Add item to cart
    const addItem = (product) => {
        setCartItems(prevItems => {
            const exist = prevItems.find(item => item._id === product._id);
            if (exist) {
                // Increase quantity if item already exists
                return prevItems.map(item =>
                    item._id === product._id ? { ...item, qty: item.qty + 1 } : item
                );
            } else {
                // Add new item with quantity of 1
                return [...prevItems, { ...product, qty: 1 }];
            }
        });
    };

    // Remove item from cart
    const removeItem = (productId) => {
        setCartItems(prevItems => prevItems.filter(item => item._id !== productId));
    };

    // Update item quantity
    const updateQuantity = (productId, qty) => {
        setCartItems(prevItems =>
            prevItems.map(item =>
                item._id === productId ? { ...item, qty: parseInt(qty) } : item
            )
        );
    };

    // Function to clear the cart
    const clearCart = () => {
        setCartItems([]);
    };


    return (
        <CartContext.Provider value={{ cartItems, addItem, removeItem, updateQuantity, clearCart }}>
            {children}
        </CartContext.Provider>
    );
};

export default CartContext;
