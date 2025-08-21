import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ProductListPage from './ProductListPage';
import OrderPage from './OrderPage';

function App() {
  return (
    <Router>
      <nav className="bg-gray-800 p-4 text-white">
        <Link to="/products" className="mr-4">Products</Link>
        <Link to="/orders">Orders</Link>
      </nav>

      <Routes>
        <Route path="/products" element={<ProductListPage />} />
        <Route path="/orders" element={<OrderPage />} />
      </Routes>
    </Router>
  );
}

export default App;
