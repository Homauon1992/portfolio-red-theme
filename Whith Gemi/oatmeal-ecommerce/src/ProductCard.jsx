import React from 'react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} className="product-image" />
      <h3>{product.title}</h3>
      <p className="product-price">${product.price.toFixed(2)}</p>
      <p className="product-weight">Weight: {product.weight}</p>
      <div className="product-reviews">
        {'⭐'.repeat(product.stars)} ({product.reviews} reviews)
      </div>
      <button className="add-to-cart-button">Add to Cart</button>
    </div>
  );
};

export default ProductCard;
