import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Link, useNavigate } from "react-router-dom";
import DeleteProduct from "./DeleteProduct";


function Show() {

  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState("");
  const [error, setError] = useState(null);

  async function fetchProductById() {
    try {

      const response = await fetch(`http://localhost:3000/monapi/products/${id}`);
      const result = await response.json();
      console.log(result.data);
      setProduct(result.data);


    } catch (error) {
      setError("Impossible de récupérer la data");
    };
  }

  useEffect(() => {
    fetchProductById();
  }, [id]);

  if (error) return <p>{error}</p>;


  return (

    <>
      <article className="show-container">
        <h2>{product.name}</h2>
        <p> Référence : {product.id}</p>
        <p> Prix : {product.price}</p>
      </article>
      <div className="button-container">
        <button onClick={() => navigate(`/products/${id}/set`)}>
          Modifier
        </button>
        <DeleteProduct />
      </div>
      <button className="button-return">
        <Link to="/">← Retour à la liste des produits</Link>
      </button>


    </>

  )
}

export default Show;