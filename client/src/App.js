// client/src/App.js
import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import HomePage from './pages/HomePage';
import CataloguePage from './pages/CataloguePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderConfirmationPage from './pages/OrderConfirmationPage';
import AboutPage from './pages/AboutPage'; // Import About Page
import BlogPage from './pages/BlogPage';   // Import Blog Page

function App() {
  return (
    <div className="bg-gray-100 min-h-screen">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/catalogue" element={<CataloguePage />} />
          <Route path="/about" element={<AboutPage />} /> {/* Add About Route */}
          <Route path="/blog" element={<BlogPage />} />   {/* Add Blog Route */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/confirmation" element={<OrderConfirmationPage />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
