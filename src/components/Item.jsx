import { Link } from "react-router-dom";
import { deletePokemon } from "../api/pokemonApi";

function Item({ pokemon, onDelete }) {
  async function handleDelete() {
    const confirmed = window.confirm(
      `Är du säker på att du vill ta bort ${pokemon.name}?`
    );
    if (!confirmed) return;

    try {
      await deletePokemon(pokemon.id);
      onDelete(pokemon.id);
    } catch (err) {
      alert(`Fel: ${err.message}`);
    }
  }

  return (
    <div className={`item-card type-${pokemon.types[0]}`}>
      <div className="item-card-image">
        <img src={pokemon.image} alt={pokemon.name} loading="lazy" />
      </div>
      <div className="item-card-body">
        <span className="item-id">#{String(pokemon.id).padStart(3, "0")}</span>
        <h3 className="item-name">{pokemon.name}</h3>
        <div className="item-types">
          {pokemon.types.map((t) => (
            <span key={t} className={`type-badge type-${t}`}>
              {t}
            </span>
          ))}
        </div>
        <div className="item-stats">
          <span>HP {pokemon.hp}</span>
          <span>ATK {pokemon.attack}</span>
          <span>DEF {pokemon.defense}</span>
        </div>
      </div>
      <div className="item-card-actions">
        <Link to={`/pokemon/${pokemon.id}`} className="btn btn-view">
          Visa
        </Link>
        <button onClick={handleDelete} className="btn btn-delete">
          Ta bort
        </button>
      </div>
    </div>
  );
}

export default Item;
