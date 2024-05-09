import './cart-icon.style.scss';
import { ReactComponent as ShoppingIcon } from '../../assets/shopping-cart.svg';
import { setIsCartOpen } from '../../store/cart/cart.reducer';
import { useDispatch, useSelector } from 'react-redux';
import { selectCartLength, selectIsCartOpen } from '../../store/cart/cart.selector';

const CartIcon = () => {
    // const { isCartOpen, cartLength } = useContext(CartContext);
    const isCartOpen = useSelector(selectIsCartOpen);
    const cartLength = useSelector(selectCartLength);

    const dispatch = useDispatch();

    const displayCart = () => dispatch(setIsCartOpen(!isCartOpen));

    return (
        <div className='cart-icon-container' onClick={displayCart}>
            <ShoppingIcon className='cart-icon' />
            <span>{cartLength}</span>
        </div>
    )
}

export default CartIcon;