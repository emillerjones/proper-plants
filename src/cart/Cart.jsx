export default function Cart({
    cart,
    increaseQuantity,
    decreaseQuantity,


}) {
    return(
        <section>
            <ol className="cart-list">
                {cart.map((cartItem) => (
                <li
                    className="cart-item"
                    key={cartItem.id}
                >
                    {/* {cartItem.id} */}
                    {cartItem.image}
                    {cartItem.name}
                    <div className="cart-row">
                        <button onClick={() => decreaseQuantity(cartItem)}>
                            -
                        </button>

                        <span>{cartItem.quantity}</span>

                        <button onClick={() => increaseQuantity(cartItem)}>
                            +
                        </button>
                    </div>
                </li>
                ))}
            </ol>
        </section>
    );
}