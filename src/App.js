import React,  { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import LoginPage from "../src/components/LoginPage";
import RegisterPage from "../src/components/RegisterPage";
import HeaderPage from "../src/components/HeaderPage";
import HomePage from "../src/components/HomePage";
import BrandsPage from "../src/components/BrandsPage";
import CartPage from "./components/CartPage";
import CategoriesPage from "./components/CategoriesPage";
import WishListPage from "./components/WishListPage";
import ProductsPage from "./components/ProductsPage";

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
   const [cartCount, setCartCount] = useState(0);
  return (
    <Router>
      <div className="App">
       
      {isLoggedIn && <HeaderPage cartCount={cartCount} />}
        <Routes>
           <Route path="/login" element={<LoginPage setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="*" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/" element={isLoggedIn ?<HomePage/> :<LoginPage setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/wishList" element={isLoggedIn ?<WishListPage />  :<LoginPage setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/brands" element={isLoggedIn ?<BrandsPage /> :<LoginPage setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/products" element={isLoggedIn ?<ProductsPage setCartCount={setCartCount} /> :<LoginPage setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/categories" element={isLoggedIn ?<CategoriesPage />:<LoginPage setIsLoggedIn={setIsLoggedIn} />} />
          <Route path="/cart" element={isLoggedIn ?<CartPage /> :<LoginPage setIsLoggedIn={setIsLoggedIn} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

 {/* <nav className="p-3 bg-dark text-white">
          <Link to="/login" className="text-white me-3">
            Login
          </Link>
          <Link to="/register" className="text-white">
            Register
          </Link>
        </nav> */}
