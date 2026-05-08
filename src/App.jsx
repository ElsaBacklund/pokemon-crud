import { Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";
import Nav from "./components/Nav";
import Home from "./pages/Home";
import ItemsPage from "./pages/ItemsPage";
import ItemDetailsPage from "./pages/ItemDetailsPage";
import CreateItemPage from "./pages/CreateItemPage";
import { getAll } from "./api/pokemonApi";

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchPokemon() {
      try {
        setLoading(true);
        setError(null);
        const data = await getAll(20);
        setPokemon(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchPokemon();
  }, []);

  // Lägg till en ny Pokémon i state
  function handleCreate(newPokemon) {
    setPokemon((prev) => [newPokemon, ...prev]);
  }

  // Uppdatera en befintlig Pokémon i state
  function handleUpdate(updatedPokemon) {
    setPokemon((prev) =>
      prev.map((p) => (p.id === updatedPokemon.id ? updatedPokemon : p))
    );
  }

  // Ta bort en Pokémon från state
  function handleDelete(id) {
    setPokemon((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="app">
      <Nav />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home pokemon={pokemon} loading={loading} error={error} />} />
          <Route
            path="/pokemon"
            element={
              <ItemsPage
                pokemon={pokemon}
                loading={loading}
                error={error}
                onDelete={handleDelete}
              />
            }
          />
          <Route
            path="/pokemon/:id"
            element={
              <ItemDetailsPage
                pokemon={pokemon}
                onUpdate={handleUpdate}
                onDelete={handleDelete}
              />
            }
          />
          <Route
            path="/create"
            element={<CreateItemPage onCreate={handleCreate} />}
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
