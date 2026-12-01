import { Link } from "react-router-dom";
import { useCart } from "../context/cartcontext";

function Toast() {
  const { toast } = useCart();

  if (!toast) return null;

  return (
    <div className="toast" key={toast.stamp} role="status">
      <i className="fa-solid fa-circle-check"></i>
      <span>{toast.name} added</span>
      <Link to="/cart">View cart</Link>
    </div>
  );
}

export default Toast;