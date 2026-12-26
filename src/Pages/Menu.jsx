import { useState } from "react";
import DishCard from "../components/DishCard";
import { categories, diets, dishes } from "../data/dishes";
import banner from "../images/sushi2.png";

function Choices({ options, value, onChange }) {
  return options.map((o) => (
    <button
      key={o}
      type="button"
      className={o === value ? "on" : ""}
      aria-pressed={o === value}
      onClick={() => onChange(o)}
    >
      {o}
    </button>
  ));
}

export default function Menu() {
  const [category, setCategory] = useState(categories[0]);
  const [diet, setDiet] = useState(diets[0]);
  const [query, setQuery] = useState("");
  const shown = dishes.filter(
    (d) =>
      (category === categories[0] || d.category === category) &&
      (diet === diets[0] || d.tags.includes(diet)) &&
      d.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <main>
      <div
        className="hero slim"
        style={{
          backgroundImage: `linear-gradient(#000a, #000a), url(${banner})`,
        }}
      >
        <div>
          <h1 style={{ textTransform: "uppercase" }}>Our menu</h1>All prices in
          Malaysian Ringgit (RM) · Prepared fresh daily
        </div>
      </div>
      <div className="tabs">
        <div className="wrap">
          <Choices
            options={categories}
            value={category}
            onChange={setCategory}
          />
        </div>
      </div>
      <div className="wrap tools">
        <input
          type="search"
          aria-label="Search dishes"
          placeholder="Search salmon, takoyaki, teppanyaki..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="chips">
          <Choices options={diets} value={diet} onChange={setDiet} />
        </div>
      </div>
      <div className="wrap" style={{ paddingBottom: 64 }}>
        <div className="grid four">
          {shown.map((d) => (
            <DishCard key={d.name} dish={d} />
          ))}
        </div>
        {shown.length === 0 && (
          <p>No dishes match. Clear the search or choose another filter.</p>
        )}
      </div>
    </main>
  );
}
