import type { Dish } from '@/content';

/** A price, or one per size. With a label, also the allergen numbers: on the menu page, where the list explains them. */
export function Prices({ dish, label }: { dish: Dish; label?: string }) {
  return (
    <p className="prices">
      {dish.prices.map((p) => (
        <span key={p.size + p.label} className="prices__one">
          {p.size && <small>{p.size}</small>} {p.label}
        </span>
      ))}
      {label && dish.allergens.length > 0 && (
        <span className="prices__al">
          <span className="sr">{label}: </span>
          {dish.allergens.join(', ')}
        </span>
      )}
    </p>
  );
}
