import { NavLink } from "react-router-dom";

function Nav() {

    return (
        <nav>
            <ul>
                <li>
                    <NavLink to="/products">Tous les produits</NavLink>
                </li>
                <li>
                    <NavLink to="/products/create">Ajouter un nouveau produit</NavLink>
                </li>

            </ul>
        </nav>


    )

}

export default Nav;