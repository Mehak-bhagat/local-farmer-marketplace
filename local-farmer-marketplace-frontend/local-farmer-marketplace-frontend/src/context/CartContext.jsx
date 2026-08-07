import React, { createContext, useContext, useEffect, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {

    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem("cartItems");
        return savedCart ? JSON.parse(savedCart) : [];
    });

    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (product) => {

        const existingProduct = cartItems.find(
            (item) => item.id === product.id
        );

        if (existingProduct) {

            setCartItems(
                cartItems.map((item) =>
                    item.id === product.id
                        ? {
                            ...item,
                            quantity: item.quantity + 1
                        }
                        : item
                )
            );

        } else {

            setCartItems([
                ...cartItems,
                {
                    ...product,
                    quantity: 1
                }
            ]);

        }
    };

    const removeFromCart = (id) => {

        setCartItems(
            cartItems.filter((item) => item.id !== id)
        );

    };

    const updateQuantity = (id, quantity) => {

        if (quantity <= 0) {
            removeFromCart(id);
            return;
        }

        setCartItems(
            cartItems.map((item) =>
                item.id === id
                    ? {
                        ...item,
                        quantity: quantity
                    }
                    : item
            )
        );

    };

    const clearCart = () => {

        setCartItems([]);
        localStorage.removeItem("cartItems");

    };

    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                cartItems,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                totalPrice
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => {

    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart must be used inside CartProvider");
    }

    return context;
};

export default CartProvider;