function Cart({ cart, removeFromCart, updateQuantity }) {
    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity,
        0
    );

    return (
        <main className="cart-page">
            <h1>Shopping Cart</h1>
            {cart.length === 0 ? (
                <p className="empty-cart">Your cart is empty.</p>
            ) : (
                <div className="cart-layout">
                    <div className="cart-items">
                        {cart.map((item) => (
                            <div className="cart-item" key={item.id}>
                                {item.image && (
                                    <img src={item.image} alt={item.title} />
                                )}
                                <div className="cart-item-info">
                                    <h2>{item.title}</h2>
                                    <strong>${item.price}</strong>
                                </div>
                                <div className="cart-item-actions">
                                    <label>
                                        Qty
                                        <input
                                            type="number"
                                            min="1"
                                            value={item.quantity}
                                            onChange={(event) => updateQuantity(item.id, event.target.value)}
                                        />
                                    </label>
                                    <button type="button" onClick={() => removeFromCart(item.id)}>
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    <aside className="cart-summary">
                        <h2>Order Summary</h2>
                        <div>
                            <span>Items</span>
                            <strong>{cart.reduce((total, item) => total + item.quantity, 0)}</strong>
                        </div>
                        <div className="cart-total">
                            <span>Total</span>
                            <strong>{totalPrice.toFixed(2)}</strong>
                        </div>
                    </aside>
                </div>
            )}
        </main>
    );
}

export default Cart;