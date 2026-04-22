import { useEffect, useState } from "react";
import PokemonCard from "../components/PokemonCard.jsx";
import Pagination from "../components/Pagination.jsx";
import "./Pokedex.css";

const LIMIT = 20;

function Pokedex() {
  const [pokemonList, setPokemonList] = useState([]);
  const [page, setPage] = useState(0);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`https://pokeapi.co/api/v2/pokemon?limit=${LIMIT}&offset=${page * LIMIT}`)
      .then((res) => res.json())
      .then((data) => {
        setPokemonList(data.results);
        setTotal(data.count);
        setLoading(false);
      });
  }, [page]);

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <div className="pokedex-page">
      <h1>Pokédex</h1>
      <p className="subtitle">Browse through all Pokémon</p>

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />

      {loading ? (
        <p className="loading-text">Loading Pokémon...</p>
      ) : (
        <div className="pokemon-grid">
          {pokemonList.map((p) => (
            <PokemonCard key={p.name} name={p.name} />
          ))}
        </div>
      )}

      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  );
}

export default Pokedex;
