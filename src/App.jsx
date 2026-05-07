

import { useMemo, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header.jsx';
import HomePage from './components/HomePage.jsx';
import CategoryPage from './components/CategoryPage.jsx';
import CartPage from './components/CartPage.jsx';
import CheckoutPage from './components/CheckoutPage.jsx';
import OrderHistory from './components/OrderHistory.jsx';
import OrderDetail from './components/OrderDetail.jsx';
import CartSidebar from './components/CartSidebar.jsx';
import { products } from './data/products.js';


function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const normalizedSearch = searchTerm.trim().toLowerCase();

  const filteredProducts = useMemo(() => {
    if (!normalizedSearch) return products;
    return products.filter((product) =>
      product.name.toLowerCase().includes(normalizedSearch) ||
      product.category.toLowerCase().includes(normalizedSearch)
    );
  }, [products, normalizedSearch]);

  const resultCount = filteredProducts.length;

  return (
    <BrowserRouter>
      <div className="app-shell">
        <Header 
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          resultCount={resultCount}
        />
        <main className="app-content">
          <Routes>
            <Route path="/" element={<HomePage products={filteredProducts} searchTerm={searchTerm} />} />
            <Route path="/category/:category" element={<CategoryPage products={products} />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/orders" element={<OrderHistory />} />
            <Route path="/orders/:id" element={<OrderDetail />} />
          </Routes>
        </main>
        <CartSidebar />
      </div>
    </BrowserRouter>
  );
}

export default App;
