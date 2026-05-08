import Item from "./Item";

function ItemList({ pokemon, onDelete }) {
  if (pokemon.length === 0) {
    return <p className="empty-message">Inga Pokémon hittades.</p>;
  }

  return (
    <div className="item-list">
      {pokemon.map((p) => (
        <Item key={p.id} pokemon={p} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default ItemList;
