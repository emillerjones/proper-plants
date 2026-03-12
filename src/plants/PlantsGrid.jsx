export default function PlantsGrid({
    plants
    ,addToCart
}) {
    return(
        <section>
            <ol>
                {plants.map((plant) => (
                <li
                    key={plant.id}
                >
                    {plant.id}
                    {plant.image}
                    {plant.name}
                    {plant.quantity}
                    <button onClick={() => addToCart(plant)} >Add Plant to Cart</button>
                </li>
                ))}
            </ol>
        </section>
    );
}