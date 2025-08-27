// Components/CartContext.js
import React, { createContext, useState } from "react";

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (product, quantity = 1) => {
        setCartItems(prev => {
            const i = prev.findIndex(x => x.id === product.id);
            if (i !== -1) {
                const copy = [...prev];
                const prevQty = copy[i].quantity ?? 1;
                copy[i] = { ...copy[i], quantity: prevQty + quantity };
                return copy;
            }
            // sirf zaroori fields store
            return [
                ...prev,
                {
                    id: Date.now().toString(), // unique id generate karne ke liye
                    title: product.title,
                    description: product.description,
                    images: product.images,
                    price: product.price,
                    quantity,
                },
            ];
        });
    };

    const removeFromCart = (id) => {
        setCartItems(prev => prev.filter(x => x.id !== id));
    };

    const updateQuantity = (id, quantity) => {
        setCartItems(prev => prev.map(x => (x.id === id ? { ...x, quantity } : x)));
    };

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity }}>
            {children}
        </CartContext.Provider>
    );
};
