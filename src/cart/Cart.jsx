export default function Cart({
    cart,
    increaseQuantity,
    decreaseQuantity,


}) {
    return(
        <section>
            <ol>
                {cart.map((cartItem) => (
                <li
                    key={cartItem.id}
                >
                    {cartItem.id}
                    {cartItem.image}
                    {cartItem.name}
                    {cartItem.quantity}
                    <button onClick={() => increaseQuantity(cartItem)}>Increase Quantity</button>
                    <button onClick={() => decreaseQuantity(cartItem)}>Decrease Quantity</button>
                </li>
                ))}
            </ol>
        </section>
    );
}