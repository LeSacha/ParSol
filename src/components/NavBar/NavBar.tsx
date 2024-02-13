import { NavLink } from "react-router-dom";
import "./NavBar.css"

export default function NavBar() {
    return (
        <>
        <nav className="navbar">
        <NavLink
            to="/"
            className={({ isActive }) =>
                isActive ? "activeLink" : undefined
            }
        >
            Accueil
        </NavLink>

        <NavLink
            to="/ads"
            className={({ isActive }) =>
                isActive ? "activeLink" : undefined
            }
        >
            Ads
        </NavLink>

        <NavLink
            to="/authentication"
            className={({ isActive }) =>
                isActive ? "activeLink" : undefined
            }
        >
            Authentication
        </NavLink>

        <NavLink
            to="/carpooling"
            className={({ isActive }) =>
                isActive ? "activeLink" : undefined
            }
        >
           Carpooling
        </NavLink>

        <NavLink
            to="/outings"
            className={({ isActive }) =>
                isActive ? "activeLink" : undefined
            }
        >
            Outings
        </NavLink>

        <NavLink
            to="/tutoring"
            className={({ isActive }) =>
                isActive ? "activeLink" : undefined
            }
        >
            Tutoring
        </NavLink>
        </nav>
        </>
    )
}