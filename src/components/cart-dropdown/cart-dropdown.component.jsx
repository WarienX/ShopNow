import CustomButton from '../button/button.component';
import './cart-dropdown.style.scss';

const CartDropdown = () => {
    return (
        <div className='cart-dropdown-container'>
            <div className='cart-items' />
            <div className='empty-message'>NO ITEMS ADDED TO CART</div>
            <CustomButton label="GO TO CHECKOUT" type={"button"} className='btn go-to-checkout'/>
        </div>
    )
}

export default CartDropdown;