export default function DishCard({ dish, detailed }) {
  return (
    <article className={dish.soldOut ? 'card sold' : 'card'}>
      <div className="pic">
        <img src={dish.image} alt={dish.name} loading="lazy" />
        {dish.soldOut && <span className="badge">SOLD OUT</span>}
      </div>
      <div className="info">
        <div>
          <h3>{dish.name}</h3>
          {detailed && <small className="muted">{[dish.category, ...dish.tags, dish.note].join(' · ')}</small>}
        </div>
        <span className="price">RM {dish.price.toFixed(2)}</span>
      </div>
    </article>
  );
}
