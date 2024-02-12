import { NavLink } from "react-router-dom";

export default function NavBar() {
    return (
        <NavLink
            to="/"
            className={({ isActive }) =>
                isActive ? "activeLink" : undefined
            }
        >
            Accueil
        </NavLink>


    )
}