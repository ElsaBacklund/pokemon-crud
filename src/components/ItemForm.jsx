import { useState } from "react";

const POKEMON_TYPES = [
  "normal", "fire", "water", "electric", "grass", "ice",
  "fighting", "poison", "ground", "flying", "psychic", "bug",
  "rock", "ghost", "dragon", "dark", "steel", "fairy",
];

function ItemForm({ initialData = {}, onSubmit, submitLabel = "Spara" }) {
  const [formData, setFormData] = useState({
    name: initialData.name || "",
    type: initialData.types?.[0] || "normal",
    hp: initialData.hp || 50,
    attack: initialData.attack || 50,
    defense: initialData.defense || 50,
    image: initialData.image || "",
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function validate() {
    const newErrors = {};
    if (!formData.name.trim()) {
      newErrors.name = "Namn är obligatoriskt.";
    } else if (formData.name.trim().length < 2) {
      newErrors.name = "Namnet måste vara minst 2 tecken.";
    }
    if (formData.hp < 1 || formData.hp > 999) {
      newErrors.hp = "HP måste vara mellan 1 och 999.";
    }
    if (formData.attack < 1 || formData.attack > 999) {
      newErrors.attack = "Attack måste vara mellan 1 och 999.";
    }
    if (formData.defense < 1 || formData.defense > 999) {
      newErrors.defense = "Defense måste vara mellan 1 och 999.";
    }
    return newErrors;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Rensa felet för det fältet när användaren skriver
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    try {
      setSubmitting(true);
      await onSubmit(formData);
    } catch (err) {
      setErrors({ form: err.message });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="item-form" onSubmit={handleSubmit} noValidate>
      {errors.form && <div className="form-error-banner">{errors.form}</div>}

      <div className="form-group">
        <label htmlFor="name">Namn *</label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="t.ex. pikachu"
          className={errors.name ? "input-error" : ""}
        />
        {errors.name && <span className="field-error">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="type">Typ</label>
        <select id="type" name="type" value={formData.type} onChange={handleChange}>
          {POKEMON_TYPES.map((t) => (
            <option key={t} value={t}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </option>
          ))}
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="hp">HP</label>
          <input
            id="hp"
            name="hp"
            type="number"
            min="1"
            max="999"
            value={formData.hp}
            onChange={handleChange}
            className={errors.hp ? "input-error" : ""}
          />
          {errors.hp && <span className="field-error">{errors.hp}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="attack">Attack</label>
          <input
            id="attack"
            name="attack"
            type="number"
            min="1"
            max="999"
            value={formData.attack}
            onChange={handleChange}
            className={errors.attack ? "input-error" : ""}
          />
          {errors.attack && <span className="field-error">{errors.attack}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="defense">Defense</label>
          <input
            id="defense"
            name="defense"
            type="number"
            min="1"
            max="999"
            value={formData.defense}
            onChange={handleChange}
            className={errors.defense ? "input-error" : ""}
          />
          {errors.defense && <span className="field-error">{errors.defense}</span>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="image">Bild-URL (valfritt)</label>
        <input
          id="image"
          name="image"
          type="url"
          value={formData.image}
          onChange={handleChange}
          placeholder="https://..."
        />
      </div>

      <button type="submit" className="btn btn-primary" disabled={submitting}>
        {submitting ? "Sparar..." : submitLabel}
      </button>
    </form>
  );
}

export default ItemForm;
