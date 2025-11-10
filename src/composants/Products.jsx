import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Products() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);


  async function fetchProducts() {
    try {

      const response = await fetch("http://localhost:3000/monapi/products");
      if (!response.ok) {
        throw new Error("Erreur lors de la récupération des produits");
      }
      const result = await response.json();

      setProducts(result.data);

    } catch (error) {
      setError(error.message);
    }
  }

  useEffect(() => {
    fetchProducts();
  }, []);


  if (error) return <p>Erreur : {error}</p>;

  return (
    <>
      <h2>Tous les produits</h2>
      <section className="products-container">
        {products.map((product) => (
          <Link key={product.id} to={`/products/${product.id}`}>
            <article>
              <h3>{product.name}</h3>
              <p>Référence : {product.id}</p>
              <p>Prix : {product.price} €</p>
            </article>
          </Link>
        ))}
      </section>
    </>
  );
}

export default Products;
