import CustomButton from '../button/button.component';
import CartItems from '../cart-items/cart-items.component';
import './cart-dropdown.style.scss';

const CartDropdown = () => {
    return (
        <div className='cart-dropdown-container'>
            <CartItems />
            <CustomButton label="GO TO CHECKOUT" type={"button"} className='btn go-to-checkout'/>
        </div>
    )
}

export default CartDropdown;