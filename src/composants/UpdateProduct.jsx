import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function UpdateProduct() {

  const { id } = useParams();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();


  useEffect(() => {
    const fetchProductById = async () => {
      const res = await fetch(`http://localhost:3000/monapi/products/${id}`);
      if (res.ok) {
        const response = await res.json();
        console.log("Produits récupérés:", response);

        setName(response.data.name);
        setPrice(response.data.price);
      }
    };
    fetchProductById();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`http://localhost:3000/monapi/products/${id}`, {

        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, price }),
      });

      const data = await response.json();


      if (response.ok) {
        setMessage("Produit modifié avec succès !");
        navigate("/products");
      } else {
        console.error("Erreur:", data);
        setMessage(
          data.error
            ? `${data.error}`
            : "Une erreur est survenue lors de la modification."
        );
      }

    } catch (error) {
      console.error(error);
      setMessage("Erreur de connexion au serveur");
    }
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <h2>Modifier le produit </h2>

        <label htmlFor="name">Nom du produit</label>
        <input
          type="text"
          placeholder="Nom du produit"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label htmlFor="price">Prix du produit</label>
        <input
          type="number"
          placeholder="Prix du produit"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          required
        />

        <button type="submit" >
          Envoyer
        </button>
        {message && <p >{message}</p>}
        {error && <p >{error}</p>}
      </form>

    </>


  );
}

export default UpdateProduct;