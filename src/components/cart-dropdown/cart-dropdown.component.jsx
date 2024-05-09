import { useNavigate } from 'react-router-dom';
import CustomButton from '../button/button.component';
import CartListItems from '../cart-list-items/cart-list-items.component';
import './cart-dropdown.style.scss';
import { setIsCartOpen } from '../../store/cart/cart.reducer';
import { useDispatch } from 'react-redux';

const CartDropdown = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const goToCheckout = () => {
        dispatch(setIsCartOpen(false));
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