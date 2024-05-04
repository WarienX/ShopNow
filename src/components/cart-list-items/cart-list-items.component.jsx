import CartItem from '../cart-item/cart-item.component';
import './cart-list-items.style.scss';
import { useSelector } from 'react-redux';
import { selectCartItems, selectIsCartOpen } from '../../store/cart/cart.selector';

const CartListItems = () => {

    // const { isCartOpen, cartItems } = useContext(CartContext);
    const isCartOpen = useSelector(selectIsCartOpen);
    const cartItems = useSelector(selectCartItems);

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