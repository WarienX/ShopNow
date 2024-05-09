import CheckoutItem from '../checkout-item/checkout-item.component';
import './checkout.style.scss';
import { useSelector } from 'react-redux';
import { selectCartItems, selectCartTotal } from '../../store/cart/cart.selector';
import PaymentForm from '../payment-form/payment-form.component';

const Checkout = () => {

    // const { cartItems, cartTotal } = useContext(CartContext);
    const cartItems = useSelector(selectCartItems);
    const cartTotal = useSelector(selectCartTotal);

    return (
        <div className='checkout-container row'>
            <div className='col-md-1'></div>
            <div className='col-md-10'>
                <h2 className='center-align title'>CHECKOUT</h2>
                <div className='checkout-items-container'>
                    {
                        cartItems.length > 0 ? cartItems.map(prod => (
                            <CheckoutItem key={prod.pk} prod={prod} />
                        )) : <div className='empty-message'>NO ITEMS ADDED TO CART</div>
                    }
                </div>
                <div className='total'>Total: ₹{cartTotal}</div>
                <PaymentForm />
            </div>
            <div className='col-md-1'></div>
        </div>
    )
}

export default Checkout;