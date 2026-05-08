import ItemList from "../components/ItemList";
import { Link } from "react-router-dom";

function ItemsPage({ pokemon, loading, error, onDelete }) {
  return (
    <div className="page">
      <div className="page-header">
        <h1>Alla Pokémon</h1>
        <Link to="/create" className="btn btn-primary">
          + Skapa ny
        </Link>
      </div>

      {loading && (
        <div className="loading-container">
          <div className="pokeball-spinner" aria-label="Laddar..." />
          <p>Laddar Pokémon...</p>
        </div>
      )}

      {error && (
        <div className="error-box">
          <p>⚠️ {error}</p>
        </div>
      )}

      {!loading && !error && (
        <ItemList pokemon={pokemon} onDelete={onDelete} />
      )}
    </div>
  );
}

export default ItemsPage;
