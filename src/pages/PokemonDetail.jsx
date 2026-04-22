import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./PokemonDetail.css";

const typeColors = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD",
};

function PokemonDetail() {
  const { name } = useParams();
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
      .then((res) => res.json())
      .then((data) => {
        setPokemon(data);
        setLoading(false);
      });
  }, [name]);

  if (loading || !pokemon) {
    return <p className="loading-text">Loading...</p>;
  }

  const mainType = pokemon.types[0].type.name;

  return (
    <div className="detail-page">
      <Link to="/" className="back-link">
        &larr; Back to Pokédex
      </Link>

      <div className="detail-card" style={{ borderColor: typeColors[mainType] }}>
        <div className="detail-header">
          <img
            src={
              pokemon.sprites.other["official-artwork"].front_default ||
              pokemon.sprites.front_default
            }
            alt={pokemon.name}
            className="detail-img"
          />
          <div className="detail-info">
            <span className="detail-id">#{String(pokemon.id).padStart(3, "0")}</span>
            <h1 className="detail-name">{pokemon.name}</h1>
            <div className="detail-types">
              {pokemon.types.map((t) => (
                <span
                  key={t.type.name}
                  className="type-badge-lg"
                  style={{ background: typeColors[t.type.name] || "#777" }}
                >
                  {t.type.name}
                </span>
              ))}
            </div>
            <div className="detail-measures">
              <div>
                <span className="measure-label">Height</span>
                <span className="measure-value">{(pokemon.height / 10).toFixed(1)} m</span>
              </div>
              <div>
                <span className="measure-label">Weight</span>
                <span className="measure-value">{(pokemon.weight / 10).toFixed(1)} kg</span>
              </div>
            </div>
          </div>
        </div>

        <div className="detail-sections">
          <div className="detail-section">
            <h2>Base Stats</h2>
            <div className="stats-list">
              {pokemon.stats.map((s) => (
                <div key={s.stat.name} className="stat-row">
                  <span className="stat-name">{s.stat.name.replace("-", " ")}</span>
                  <span className="stat-value">{s.base_stat}</span>
                  <div className="stat-bar">
                    <div
                      className="stat-fill"
                      style={{
                        width: `${Math.min((s.base_stat / 255) * 100, 100)}%`,
                        background: typeColors[mainType] || "#dc0a2d",
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="detail-section">
            <h2>Abilities</h2>
            <div className="abilities-list">
              {pokemon.abilities.map((a) => (
                <span key={a.ability.name} className="ability-badge">
                  {a.ability.name.replace("-", " ")}
                  {a.is_hidden && <span className="hidden-label"> (hidden)</span>}
                </span>
              ))}
            </div>
          </div>

          <div className="detail-section">
            <h2>Sprites</h2>
            <div className="sprites-row">
              {pokemon.sprites.front_default && (
                <img src={pokemon.sprites.front_default} alt="front" />
              )}
              {pokemon.sprites.back_default && (
                <img src={pokemon.sprites.back_default} alt="back" />
              )}
              {pokemon.sprites.front_shiny && (
                <img src={pokemon.sprites.front_shiny} alt="shiny front" />
              )}
              {pokemon.sprites.back_shiny && (
                <img src={pokemon.sprites.back_shiny} alt="shiny back" />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PokemonDetail;
