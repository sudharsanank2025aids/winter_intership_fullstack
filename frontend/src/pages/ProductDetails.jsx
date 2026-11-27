import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';

const ProductDetails = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    const getProduct = async () => {
      try {
        const response = await fetch(
          `https://fakestoreapi.com/products/${encodeURIComponent(productId)}`,
          { signal: controller.signal },
        );

        if (!response.ok) {
          throw new Error(`Failed to load product (${response.status}).`);
        }

        const productDetails = await response.json();
        if (!productDetails || typeof productDetails !== 'object') {
          throw new Error('The product response was invalid.');
        }

        setProduct(productDetails);
      } catch (requestError) {
        if (requestError instanceof Error && requestError.name === 'AbortError') {
          return;
        }

        setError('Unable to load this product. Please try again later.');
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    getProduct();
    return () => controller.abort();
  }, [productId]);

  return (
    <main className="route-page product-details">
      <Link to="/products">Back to products</Link>
      {isLoading && <p>Loading product...</p>}
      {error && <p role="alert">{error}</p>}
      {product && (
        <article>
          <h1>{product.title}</h1>
          <img src={product.image} alt={product.title} />
          <p>{product.description}</p>
          <p className="product-price">${Number(product.price).toFixed(2)}</p>
        </article>
      )}
    </main>
  );
};

export default ProductDetails;
