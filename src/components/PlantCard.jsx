import React from "react";

function PlantCard({ plant, onToggleStock }) {
  const isOutOfStock = plant.outOfStock === true;

  return (
    <li className="card" data-testid="plant-item">
      <img src={plant.image} alt={plant.name} />
      <h4>{plant.name}</h4>
      <p>Price: {plant.price}</p>
      <button
        className={isOutOfStock ? "" : "primary"}
        onClick={() => onToggleStock(plant.id)}
      >
        {isOutOfStock ? "Out of Stock" : "In Stock"}
      </button>
    </li>
  );
}

export default PlantCard;
