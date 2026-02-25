import React, { createContext, useState, useContext, useEffect } from 'react';
import { toast } from 'react-toastify';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) setUser(JSON.parse(savedUser));
    
    setProducts([
      { id: 1, name: 'Fresh Apples', price: 3.99, category: 'Fruits', image: '🍎', stock: 50 },
      { id: 2, name: 'Organic Bananas', price: 2.49, category: 'Fruits', image: '🍌', stock: 100 },
      { id: 3, name: 'Fresh Milk', price: 4.99, category: 'Dairy', image: '🥛', stock: 30 },
      { id: 4, name: 'Whole Wheat Bread', price: 3.49, category: 'Bakery', image: '🍞', stock: 40 },
      { id: 5, name: 'Fresh Tomatoes', price: 2.99, category: 'Vegetables', image: '🍅', stock: 60 },
      { id: 6, name: 'Eggs (12 pack)', price: 5.99, category: 'Dairy', image: '🥚', stock: 45 },
    ]);
  }, []);

  const login = (email, password) => {
    const userData = { email, name: email.split('@')[0] };
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    toast.success('Login successful!');
  };

  const register = (email, password, name) => {
    const userData = { email, name };
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    toast.success('Registration successful!');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    toast.info('Logged out successfully');
  };

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
    toast.success(`${product.name} added to cart`);
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter(item => item.id !== productId));
    toast.info('Item removed from cart');
  };

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(cart.map(item => item.id === productId ? { ...item, quantity } : item));
    }
  };

  const addToWishlist = (product) => {
    if (!wishlist.find(item => item.id === product.id)) {
      setWishlist([...wishlist, product]);
      toast.success(`${product.name} added to wishlist`);
    }
  };

  const removeFromWishlist = (productId) => {
    setWishlist(wishlist.filter(item => item.id !== productId));
    toast.info('Item removed from wishlist');
  };

  const addProduct = (product) => {
    setProducts([...products, { ...product, id: Date.now() }]);
    toast.success('Product added successfully');
  };

  const updateProduct = (productId, updatedProduct) => {
    setProducts(products.map(p => p.id === productId ? { ...p, ...updatedProduct } : p));
    toast.success('Product updated successfully');
  };

  const deleteProduct = (productId) => {
    setProducts(products.filter(p => p.id !== productId));
    toast.success('Product deleted successfully');
  };

  const placeOrder = (orderDetails) => {
    const order = {
      id: Date.now(),
      items: cart,
      total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
      ...orderDetails,
      status: 'Processing',
      date: new Date().toISOString()
    };
    setOrders(prevOrders => [...prevOrders, order]);
    setCart([]);
    toast.success('Order placed successfully!');
    
    setTimeout(() => {
      updateOrderStatus(order.id, 'Shipped');
    }, 3000);
    
    return order;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(prevOrders => prevOrders.map(o => o.id === orderId ? { ...o, status } : o));
    toast.info(`Order #${orderId} is now ${status}`);
  };

  return (
    <AppContext.Provider value={{
      user, login, register, logout,
      products, addProduct, updateProduct, deleteProduct,
      cart, addToCart, removeFromCart, updateCartQuantity,
      wishlist, addToWishlist, removeFromWishlist,
      orders, placeOrder, updateOrderStatus
    }}>
      {children}
    </AppContext.Provider>
  );
};
