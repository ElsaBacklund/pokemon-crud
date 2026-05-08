import axiosInstance from "./axiosConfig";

/**
 * Hämta en lista med Pokémon från API:et.
 * Create/Update/Delete hanteras lokalt i state.
 * @param {number} limit - Antal Pokémon att hämta
 */
export async function getAll(limit = 20) {
  try {
    const response = await axiosInstance.get(`/pokemon?limit=${limit}`);
    const results = response.data.results;

    // Hämta detaljdata för varje Pokémon parallellt
    const detailPromises = results.map((p) =>
      axiosInstance.get(`/pokemon/${p.name}`)
    );
    const details = await Promise.all(detailPromises);

    return details.map((res) => normalizeApiPokemon(res.data));
  } catch (error) {
    throw new Error(`Kunde inte hämta Pokémon-lista: ${error.message}`);
  }
}

/**
 * Hämta en specifik Pokémon via ID eller namn.
 * @param {string|number} id
 */
export async function getById(id) {
  try {
    const response = await axiosInstance.get(`/pokemon/${id}`);
    return normalizeApiPokemon(response.data);
  } catch (error) {
    throw new Error(`Kunde inte hämta Pokémon med id "${id}": ${error.message}`);
  }
}

/**
 * Simulera ett POST-anrop – returnerar det nya objektet med ett genererat id.
 * Sparning sker i state i applikationen.
 * @param {Object} data - { name, type, hp, attack, defense, image }
 */
export async function create(data) {
  try {
    if (!data.name || data.name.trim() === "") {
      throw new Error("Namn är obligatoriskt.");
    }
    // Generera ett unikt id baserat på timestamp
    const newPokemon = {
      id: Date.now(),
      name: data.name.trim().toLowerCase(),
      types: [data.type || "normal"],
      hp: Number(data.hp) || 50,
      attack: Number(data.attack) || 50,
      defense: Number(data.defense) || 50,
      image:
        data.image ||
        `https://placehold.co/200x200/1a1a2e/FFD700?text=${encodeURIComponent(data.name)}`,
      isCustom: true,
    };
    return newPokemon;
  } catch (error) {
    throw new Error(`Kunde inte skapa Pokémon: ${error.message}`);
  }
}

/**
 * Simulera ett PUT-anrop – returnerar det uppdaterade objektet.
 * Uppdatering sker i state i applikationen.
 * @param {number|string} id
 * @param {Object} data
 */
export async function update(id, data) {
  try {
    if (!id) throw new Error("Id saknas.");
    if (!data.name || data.name.trim() === "") {
      throw new Error("Namn är obligatoriskt.");
    }
    const updated = {
      id,
      name: data.name.trim().toLowerCase(),
      types: [data.type || "normal"],
      hp: Number(data.hp) || 50,
      attack: Number(data.attack) || 50,
      defense: Number(data.defense) || 50,
      image: data.image || `https://placehold.co/200x200/1a1a2e/FFD700?text=${encodeURIComponent(data.name)}`,
      isCustom: true,
    };
    return updated;
  } catch (error) {
    throw new Error(`Kunde inte uppdatera Pokémon: ${error.message}`);
  }
}

/**
 * Simulera ett DELETE-anrop.
 * Borttagning sker i state i applikationen.
 * @param {number|string} id
 */
export async function deletePokemon(id) {
  try {
    if (!id) throw new Error("Id saknas.");
    return { success: true, id };
  } catch (error) {
    throw new Error(`Kunde inte ta bort Pokémon: ${error.message}`);
  }
}

// Hjälpfunktion: normalisera API-data till ett konsistent format
function normalizeApiPokemon(data) {
  return {
    id: data.id,
    name: data.name,
    types: data.types.map((t) => t.type.name),
    hp: data.stats.find((s) => s.stat.name === "hp")?.base_stat ?? 0,
    attack: data.stats.find((s) => s.stat.name === "attack")?.base_stat ?? 0,
    defense: data.stats.find((s) => s.stat.name === "defense")?.base_stat ?? 0,
    image:
      data.sprites.other?.["official-artwork"]?.front_default ||
      data.sprites.front_default ||
      "",
    isCustom: false,
  };
}
