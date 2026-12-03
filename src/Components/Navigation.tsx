import { NavLink } from "react-router";

export function Navigation() {
    return (
        <nav>
            <NavLink to="/">Spotlight</NavLink>
            <NavLink to="/art-pieces">Gallery</NavLink>
        </nav>
    )
}