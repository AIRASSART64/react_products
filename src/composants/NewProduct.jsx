import { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setError("");

      const response = await fetch("http://localhost:3000/monapi/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, price }),
      });

      const res = await response.json();
      console.log("Produit ajouté :", res);

      if (response.ok) {
        setMessage("Produit ajouté avec succès");
        setName("");
        setPrice("");
        navigate("/products");

      } else {
        setMessage(res.error ? `${res.error}` : "Une erreur est survenue");
      }

    } catch (error) {
      console.error(error);
      setError("Impossible d'ajouter le produit");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Ajouter un nouveau produit</h2>

      <label>Nom du produit</label>
      <input
        type="text"
        placeholder="Nom du produit"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <label>Prix du produit</label>
      <input
        type="number"
        placeholder="Prix du produit"
        value={price}
        onChange={(e) => setPrice(Number(e.target.value))}
        required
      />

      <button type="submit">Ajouter</button>

      {message && <p>{message}</p>}
      {error && <p>{error}</p>}
    </form>
  );
}

export default NewProduct;

