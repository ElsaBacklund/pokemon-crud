import { useState } from "react";
import { useNavigate } from "react-router-dom";
import ItemForm from "./ItemForm";
import { update, deletePokemon } from "../api/pokemonApi";

function ItemDetails({ pokemon, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false);
  const navigate = useNavigate();

  async function handleUpdate(formData) {
    const updated = await update(pokemon.id, formData);
    onUpdate(updated);
    setEditing(false);
  }

  async function handleDelete() {
    const confirmed = window.confirm(
      `Är du säker på att du vill ta bort ${pokemon.name}?`
    );
    if (!confirmed) return;
    try {
      await deletePokemon(pokemon.id);
      onDelete(pokemon.id);
      navigate("/pokemon");
    } catch (err) {
      alert(`Fel: ${err.message}`);
    }
  }

  return (
    <div className="item-details">
      <div className={`details-header type-bg-${pokemon.types[0]}`}>
        <img src={pokemon.image} alt={pokemon.name} className="details-image" />
        <div className="details-header-info">
          <span className="item-id">#{String(pokemon.id).padStart(3, "0")}</span>
          <h1 className="details-name">{pokemon.name}</h1>
          <div className="item-types">
            {pokemon.types.map((t) => (
              <span key={t} className={`type-badge type-${t}`}>
                {t}
              </span>
            ))}
          </div>
          {pokemon.isCustom && (
            <span className="custom-badge">Egenskapad</span>
          )}
        </div>
      </div>

      <div className="details-stats">
        <h2>Statistik</h2>
        <div className="stat-row">
          <span className="stat-label">HP</span>
          <div className="stat-bar">
            <div className="stat-fill" style={{ width: `${Math.min(pokemon.hp, 255) / 255 * 100}%` }} />
          </div>
          <span className="stat-value">{pokemon.hp}</span>
        </div>
        <div className="stat-row">
          <span className="stat-label">Attack</span>
          <div className="stat-bar">
            <div className="stat-fill atk" style={{ width: `${Math.min(pokemon.attack, 255) / 255 * 100}%` }} />
          </div>
          <span className="stat-value">{pokemon.attack}</span>
        </div>
        <div className="stat-row">
          <span className="stat-label">Defense</span>
          <div className="stat-bar">
            <div className="stat-fill def" style={{ width: `${Math.min(pokemon.defense, 255) / 255 * 100}%` }} />
          </div>
          <span className="stat-value">{pokemon.defense}</span>
        </div>
      </div>

      <div className="details-actions">
        <button
          className="btn btn-edit"
          onClick={() => setEditing((prev) => !prev)}
        >
          {editing ? "Avbryt" : "Redigera"}
        </button>
        <button className="btn btn-delete" onClick={handleDelete}>
          Ta bort
        </button>
      </div>

      {editing && (
        <div className="edit-section">
          <h2>Redigera Pokémon</h2>
          <ItemForm
            initialData={pokemon}
            onSubmit={handleUpdate}
            submitLabel="Spara ändringar"
          />
        </div>
      )}
    </div>
  );
}

export default ItemDetails;
