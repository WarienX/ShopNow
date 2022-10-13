import CustomButton from '../button/button.component';
import CartListItems from '../cart-list-items/cart-list-items.component';
import './cart-dropdown.style.scss';

const CartDropdown = () => {
    return (
        <div className='cart-dropdown-container'>
            <CartListItems />
            <CustomButton label="GO TO CHECKOUT" type={"button"} className='btn go-to-checkout'/>
        </div>
    )
}

export default CartDropdown;