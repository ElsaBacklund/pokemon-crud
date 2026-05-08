import { NavLink } from "react-router-dom";

function Nav() {
  return (
    <nav className="nav">
      <div className="nav-brand">
        <span className="pokeball-icon">⬤</span>
        <span className="brand-text">PokéDex</span>
      </div>
      <ul className="nav-links">
        <li>
          <NavLink to="/" end className={({ isActive }) => (isActive ? "active" : "")}>
            Hem
          </NavLink>
        </li>
        <li>
          <NavLink to="/pokemon" className={({ isActive }) => (isActive ? "active" : "")}>
            Alla Pokémon
          </NavLink>
        </li>
        <li>
          <NavLink to="/create" className={({ isActive }) => (isActive ? "active" : "")}>
            + Skapa ny
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Nav;
