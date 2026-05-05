import '../styles/ProductCard.css';

function ProductCard({ product }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img src={product.imageUrl} alt={product.name} className="product-image" />
      </div>
      <div className="product-details">
        <span className="product-category">{product.category}</span>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
      </div>
      <div className="product-footer">
        <span className="product-price">{product.price}</span>
        <button className="product-button">Preview</button>
      </div>
    </article>
  );
}

export default ProductCard;
