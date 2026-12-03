import { NavLink } from "react-router";

export function Navigation() {
    return (
        <nav>
            <NavLink to="/">Spotlight</NavLink>
            <NavLink to="/art-pieces">Art Pieces</NavLink>
            <NavLink to="/favorites">Favorites</NavLink>

        </nav>
    )
}