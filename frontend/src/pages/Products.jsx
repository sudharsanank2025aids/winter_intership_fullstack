import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    const getProducts = async () => {
      try {
        const response = await fetch('https://fakestoreapi.com/products', {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Failed to load products (${response.status}).`);
        }

        const productList = await response.json();
        if (!Array.isArray(productList)) {
          throw new Error('The products response was not a list.');
        }

        setProducts(productList);
      } catch (requestError) {
        if (requestError instanceof Error && requestError.name === 'AbortError') {
          return;
        }

        setError('Unable to load products. Please try again later.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    getProducts();
    return () => controller.abort();
  }, []);

  return (
    <main className="route-page products-page">
      <h1>Products</h1>
      {isLoading && <p>Loading products...</p>}
      {error && <p role="alert">{error}</p>}
      {!isLoading && !error && products.length === 0 && <p>No products found.</p>}
      {!isLoading && !error && products.length > 0 && (
        <div className="products-grid">
          {products.map((product) => (
            <article className="product-card" key={product.id}>
              <img src={product.image} alt={product.title} loading="lazy" />
              <h2>{product.title}</h2>
              <p>${Number(product.price).toFixed(2)}</p>
              <Link to={`/products/${product.id}`}>View Details</Link>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};

export default Products;
