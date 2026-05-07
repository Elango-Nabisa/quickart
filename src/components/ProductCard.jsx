import React from 'react';
import { useCart } from '../context/CartContext';
import '../styles/ProductCard.css';

function ProductCard({ product, onAddToCart }) {
  const { addToCart } = useCart();
  const handleAdd = () => {
    const addHandler = onAddToCart || addToCart;
    if (addHandler) {
      addHandler(product);
    }
  };

  const displayPrice = typeof product.price === 'number'
    ? `$${product.price.toFixed(2)}`
    : product.price;

  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="product-image"
          loading="lazy"
        />
      </div>
      <div className="product-details">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
      </div>
      <div className="product-footer">
        <span className="product-price">{displayPrice}</span>
        <button className="product-button" type="button" onClick={handleAdd}>Add to Cart</button>
      </div>
    </article>
  );
}

export default React.memo(ProductCard);
