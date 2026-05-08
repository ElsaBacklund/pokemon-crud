import { Link } from "react-router-dom";

function Home({ pokemon, loading, error }) {
  return (
    <div className="page home-page">
      <div className="hero">
        <div className="hero-text">
          <h1>Välkommen till <span className="highlight">PokéDex</span></h1>
          <p>
            Utforska, skapa och hantera din egen Pokémon-samling.
            Hämtar data direkt från PokéAPI.
          </p>
          <div className="hero-buttons">
            <Link to="/pokemon" className="btn btn-primary">
              Visa alla Pokémon
            </Link>
            <Link to="/create" className="btn btn-secondary">
              + Skapa ny
            </Link>
          </div>
        </div>
        <div className="hero-ball" aria-hidden="true">
          <div className="ball-top" />
          <div className="ball-mid" />
          <div className="ball-bottom" />
        </div>
      </div>

      <section className="stats-section">
        {loading && <p className="loading">Laddar Pokémon...</p>}
        {error && <p className="error-message">⚠️ {error}</p>}
        {!loading && !error && (
          <div className="stat-cards">
            <div className="stat-card">
              <span className="stat-number">{pokemon.length}</span>
              <span className="stat-label">Pokémon laddade</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">
                {pokemon.filter((p) => p.isCustom).length}
              </span>
              <span className="stat-label">Egenskapade</span>
            </div>
            <div className="stat-card">
              <span className="stat-number">
                {[...new Set(pokemon.flatMap((p) => p.types))].length}
              </span>
              <span className="stat-label">Unika typer</span>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;
