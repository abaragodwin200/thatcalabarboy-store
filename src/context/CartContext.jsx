import { createContext, useContext, useState, useEffect } from "react";

export const CartContext = createContext();

export function CartProvider({ children }) {

  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem("cart");

    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const increaseQuantity = (phoneId) => {
    const updatedCart = cart.map((phone) =>
      phone.id === phoneId
        ? { ...phone, quantity: phone.quantity + 1 }
        : phone

    );

    setCart(updatedCart);

  };

  const decreaseQuantity = (phoneId) => {
    const existingPhone = cart.find((phone) => phone.id === phoneId);

    if (existingPhone.quantity > 1) {
      const updatedCart = cart.map((phone) =>
        phone.id === phoneId
          ? { ...phone, quantity: phone.quantity - 1 }
          : phone

      );

      setCart(updatedCart);
    } else {
      const updatedCart = cart.filter(
        (phone) => phone.id !== phoneId
      );

      setCart(updatedCart);
    }


  };

  const removeFromCart = (phoneId) => {
    const updatedCart = cart.filter(
      (phone) => phone.id !== phoneId
    );
    setCart(updatedCart);
  };

  const clearCart = () => {
    setCart([]);
  };

  return (
    <CartContext.Provider value={{ cart, setCart, increaseQuantity, decreaseQuantity, removeFromCart, clearCart, }}>
      {children}
    </CartContext.Provider>
  );

}

export function useCart() {
  return useContext(CartContext);
}