import './cart-icon.style.scss';
import { ReactComponent as ShoppingIcon } from '../../assets/shopping-cart.svg';

const CartIcon = () => {
    return (
        <div className='cart-icon-container'>
            <ShoppingIcon className='cart-icon' />
            <span>20</span>
        </div>
    )
}

export default CartIcon;