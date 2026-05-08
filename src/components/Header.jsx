import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import SearchBar from './SearchBar.jsx';
import '../styles/Header.css';

function Header({ searchTerm, onSearchChange, resultCount }) {
  const { getTotalItems, toggleCart } = useCart();
  const totalItems = getTotalItems();
  const categories = ['Apparel', 'Footwear', 'Accessories', 'Home', 'Stationery'];

  return (
    <header className="header">
      <div className="header-container">
        {/* Top row: Logo and Cart */}
        <div className="header-top">
          <Link to="/" className="header-logo">
            <h1 className="header-title">🛒 QuickCart</h1>
          </Link>
          <button className="cart-icon-btn" onClick={toggleCart} aria-label="View cart">
            🛒
            {totalItems > 0 && (
              <span className="cart-badge">{totalItems}</span>
            )}
          </button>
        </div>

        {/* Navigation Menu */}
        <nav className="header-nav">
          <Link to="/" className="nav-link">Home</Link>
          {categories.map(cat => (
            <Link key={cat} to={`/category/${cat}`} className="nav-link">{cat}</Link>
          ))}
          <Link to="/orders" className="nav-link">Orders</Link>
          <Link to="/cart" className="nav-link">Cart</Link>
        </nav>

        {/* Search Bar */}
        <SearchBar searchTerm={searchTerm} onSearchChange={onSearchChange} resultCount={resultCount} />
      </div>
    </header>
  );
}

export default Header;
