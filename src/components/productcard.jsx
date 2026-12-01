import { useEffect, useState } from "react";
import { useCart } from "../context/cartcontext";

function ProductCard({ id, image, name, category, price }) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return;
    const timer = setTimeout(() => setAdded(false), 1200);
    return () => clearTimeout(timer);
  }, [added]);

  function handleAdd() {
    addItem(id);
    setAdded(true);
  }

  return (
    <div className="product-card">
      <div className="card-img">
        <img src={image} alt={name} />
        <div className="card-actions">
          <button aria-label="Add to wishlist">
            <i className="fa-regular fa-heart"></i>
          </button>
          <button
            aria-label="Add to cart"
            className={added ? "added" : ""}
            onClick={handleAdd}
          >
            <i className={added ? "fa-solid fa-check" : "fa-solid fa-cart-shopping"}></i>
          </button>
        </div>
      </div>
      <h3>{name}</h3>
      <p className="card-category">{category}</p>
      <p className="card-price">${price.toFixed(2)}</p>
    </div>
  );
}

export default ProductCard;