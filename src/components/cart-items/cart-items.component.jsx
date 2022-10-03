import { useContext } from 'react';
import { CartContext } from '../../contexts/cart.context';
import './cart-items.style.scss';

const CartItems = () => {

    const { isCartOpen, cartItems } = useContext(CartContext);

    return (
        <div className='cart-items-container'>
            {
                cartItems.length > 0 && isCartOpen ? cartItems.map(prod => (
                    <div className='cart-item'>
                        <h2>{prod.name}</h2>
                        <span>{prod.quantity}</span>
                    </div>
                )) : <div className='empty-message'>NO ITEMS ADDED TO CART</div>
            }
        </div>
    )
}

export default CartItems;