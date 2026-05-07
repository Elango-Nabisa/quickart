
import React, { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import ProductList from './ProductList';
import { useCart } from '../context/CartContext';

function CategoryPage({ products }) {
  const { addToCart } = useCart();
  const { category } = useParams();
  const normalizedCategory = category?.toLowerCase() ?? '';
  const filteredProducts = useMemo(
    () => products.filter((product) => product.category.toLowerCase() === normalizedCategory),
    [products, normalizedCategory]
  );
  const categoryLabel = category
    ? category.charAt(0).toUpperCase() + category.slice(1)
    : 'Category';

  return (
    <div className="category-page">
      <h2>{category} Products</h2>
      {filteredProducts.length === 0 ? (
        <p>No products found in this category</p>
      ) : (
        <ProductList products={filteredProducts} onAddToCart={addToCart} />
      )}
    </div>
  );
}

export default CategoryPage;
