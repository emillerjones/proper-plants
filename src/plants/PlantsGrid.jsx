export default function PlantsGrid({
    plants
    ,addToCart
}) {
    return(
        <section>
            <ol className="plants-grid">
                {plants.map((plant) => (
                    <li className="plant-card" key={plant.id}>
                    <div className="plant-image">{plant.image}</div>
                    <div className="plant-name">{plant.name}</div>
                    <button onClick={() => addToCart(plant)}>Add Plant to Cart</button>
                    </li>
                ))}
            </ol>
        </section>
    );
}