import './cart-icon.style.scss';
import { ReactComponent as ShoppingIcon } from '../../assets/shopping-cart.svg';
import { useContext } from 'react';
import { CartContext } from '../../contexts/cart.context';

const CartIcon = () => {
    const { isCartOpen, setIsCartOpen, cartLength } = useContext(CartContext);

    const displayCart = () => setIsCartOpen(!isCartOpen);

    return (
        <div className='cart-icon-container' onClick={displayCart}>
            <ShoppingIcon className='cart-icon' />
            <span>{cartLength}</span>
        </div>
    )
}

export default CartIcon;