
import React from 'react';
import ProductList from './ProductList';
import { useCart } from '../context/CartContext';
import '../styles/HomePage.css';

function HomePage({ products, searchTerm }) {
  const { addToCart } = useCart();
  const hasSearch = searchTerm.trim().length > 0;

  return (
    <div className="home-page">
      {hasSearch && (
        <p className="search-results">Found {products.length} products</p>
      )}
      {products.length === 0 ? (
        <p className="no-results">No products match your search. Try another keyword.</p>
      ) : (
        <ProductList products={products} onAddToCart={addToCart} />
      )}
    </div>
  );
}

export default React.memo(HomePage);
