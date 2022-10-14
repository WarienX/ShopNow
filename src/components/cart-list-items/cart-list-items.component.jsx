import { useContext } from 'react';
import { CartContext } from '../../contexts/cart.context';
import CartItem from '../cart-item/cart-item.component';
import './cart-list-items.style.scss';

const CartListItems = () => {

    const { isCartOpen, cartItems } = useContext(CartContext);

    return (
        <div className='cart-items-container'>
            {
                cartItems.length > 0 && isCartOpen ? cartItems.map(prod => (
                    <CartItem key={prod.pk} prod={prod} />
                )) : <div className='empty-message'>NO ITEMS ADDED TO CART</div>
            }
        </div>
    )
}

export default CartListItems;