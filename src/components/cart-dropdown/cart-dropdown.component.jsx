import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../../contexts/cart.context';
import CustomButton from '../button/button.component';
import CartListItems from '../cart-list-items/cart-list-items.component';
import './cart-dropdown.style.scss';

const CartDropdown = () => {
    const navigate = useNavigate();
    const { setIsCartOpen } = useContext(CartContext);

    const goToCheckout = () => {
        setIsCartOpen(false);
        navigate('/checkout');
    }

    return (
        <div className='cart-dropdown-container'>
            <CartListItems />
            <CustomButton label="GO TO CHECKOUT" type={"button"} className='btn go-to-checkout' onClick={() => goToCheckout()} />
        </div>
    )
}

export default CartDropdown;