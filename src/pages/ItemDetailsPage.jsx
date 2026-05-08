import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import ItemDetails from "../components/ItemDetails";
import { getById } from "../api/pokemonApi";

function ItemDetailsPage({ pokemon, onUpdate, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();

  // Försök hitta Pokémon i lokalt state först
  const localPokemon = pokemon.find((p) => String(p.id) === String(id));

  const [current, setCurrent] = useState(localPokemon || null);
  const [loading, setLoading] = useState(!localPokemon);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Om vi inte har den lokalt, hämta från API
    if (!localPokemon) {
      async function fetch() {
        try {
          setLoading(true);
          setError(null);
          const data = await getById(id);
          setCurrent(data);
        } catch (err) {
          setError(err.message);
        } finally {
          setLoading(false);
        }
      }
      fetch();
    } else {
      setCurrent(localPokemon);
    }
  }, [id, localPokemon]);

  function handleUpdate(updated) {
    setCurrent(updated);
    onUpdate(updated);
  }

  function handleDelete(deletedId) {
    onDelete(deletedId);
    navigate("/pokemon");
  }

  if (loading) {
    return (
      <div className="page loading-container">
        <div className="pokeball-spinner" aria-label="Laddar..." />
        <p>Laddar Pokémon...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page">
        <div className="error-box">
          <p>⚠️ {error}</p>
          <Link to="/pokemon" className="btn btn-secondary">
            ← Tillbaka
          </Link>
        </div>
      </div>
    );
  }

  if (!current) {
    return (
      <div className="page">
        <p>Pokémon hittades inte.</p>
        <Link to="/pokemon" className="btn btn-secondary">
          ← Tillbaka
        </Link>
      </div>
    );
  }

  return (
    <div className="page">
      <Link to="/pokemon" className="back-link">
        ← Tillbaka till listan
      </Link>
      <ItemDetails
        pokemon={current}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default ItemDetailsPage;
