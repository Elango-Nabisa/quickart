import '../styles/Header.css';

function Header({ cartItemCount = 0, onCartClick }) {
  return (
    <header className="header-bar">
      <div className="header-content">
        <div className="brand-mark">Q</div>
        <div>
          <h1>QuickKart</h1>
          <p>Your lightweight shopping preview</p>
        </div>
        <button className="cart-icon-btn" onClick={onCartClick} aria-label="View cart">
          🛒
          {cartItemCount > 0 && (
            <span className="cart-badge">{cartItemCount}</span>
          )}
        </button>
      </div>
    </header>
  );
}

export default Header;
