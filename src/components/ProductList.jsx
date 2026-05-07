import React from 'react';
import ProductCard from './ProductCard.jsx';
import '../styles/ProductList.css';

function ProductList({ products, onAddToCart }) {
  return (
    <section className="product-list">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </section>
  );
}

export default React.memo(ProductList);
