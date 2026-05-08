import { useNavigate } from "react-router-dom";
import ItemForm from "../components/ItemForm";
import { create } from "../api/pokemonApi";

function CreateItemPage({ onCreate }) {
  const navigate = useNavigate();

  async function handleCreate(formData) {
    const newPokemon = await create(formData);
    onCreate(newPokemon);
    navigate("/pokemon");
  }

  return (
    <div className="page create-page">
      <div className="page-header">
        <h1>Skapa ny Pokémon</h1>
      </div>
      <div className="form-container">
        <ItemForm onSubmit={handleCreate} submitLabel="Skapa Pokémon" />
      </div>
    </div>
  );
}

export default CreateItemPage;
