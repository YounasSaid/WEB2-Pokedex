import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./PokemonCard.css";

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

function PokemonCard({ name }) {
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
      .then((res) => res.json())
      .then((data) => setPokemon(data));
  }, [name]);

  if (!pokemon) {
    return <div className="pokemon-card loading">Loading...</div>;
  }

  const mainType = pokemon.types[0].type.name;

  return (
    <Link
      to={`/pokemon/${name}`}
      className="pokemon-card"
      style={{ borderColor: typeColors[mainType] || "#ccc" }}
    >
      <div className="card-id">#{String(pokemon.id).padStart(3, "0")}</div>
      <img
        src={pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default}
        alt={name}
        className="card-img"
      />
      <h3 className="card-name">{name}</h3>
      <div className="card-types">
        {pokemon.types.map((t) => (
          <span
            key={t.type.name}
            className="type-badge"
            style={{ background: typeColors[t.type.name] || "#777" }}
          >
            {t.type.name}
          </span>
        ))}
      </div>
    </Link>
  );
}

export default PokemonCard;
