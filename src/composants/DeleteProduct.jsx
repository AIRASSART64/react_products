import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function DeleteProduct() {

  const { id } = useParams();
  const [error, setError] = useState(null);
  const navigate = useNavigate();


  const handleDelete = async () => {
    if (!window.confirm("Voulez-vous vraiment supprimer ce produit ?"))
      return;

    try {

      const response = await fetch(`http://localhost:3000/monapi/products/${id}`, {
        method: "DELETE",
      });

      console.log("response delete", response);

      if (!response.ok) throw new Error("Erreur lors de la suppression");
      navigate("/products");

    } catch (error) {
      setError("Impossible de supprimer le produit ");
    }
  };

  if (error) return <p>{error}</p>;

  return (

    <div>

      <button
        onClick={handleDelete}

        className="button-delete">
        Supprimer
      </button>

    </div>

  )


}
export default DeleteProduct;
