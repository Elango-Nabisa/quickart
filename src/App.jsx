// Sample change: Added for pull request demonstration
import Header from './components/Header.jsx';
import ProductList from './components/ProductList.jsx';
import { products } from './data/products.js';

function App() {
  return (
    <div className="app-shell">
      <Header />
      <main className="app-content">
        <h2 className="app-intro">Discover trending items for every lifestyle.</h2>
        <ProductList products={products} />
      </main>
    </div>
  );
}

export default App;
