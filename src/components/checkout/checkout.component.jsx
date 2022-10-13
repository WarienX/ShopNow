import { useContext } from 'react';
import { CartContext } from '../../contexts/cart.context';
import CheckoutItem from '../checkout-item/checkout-item.component';
import './checkout.style.scss';

const Checkout = () => {

    const { cartItems, cartTotal } = useContext(CartContext);

    return (
        <div className='checkout-container row'>
            <div className='col-md-1'></div>
            <div className='col-md-10'>
                <h2 className='center-align title'>CHECKOUT</h2>
                <div className='checkout-items-container'>
                    {
                        cartItems.length > 0 ? cartItems.map(prod => (
                            <CheckoutItem key={prod.id} prod={prod} />
                        )) : <div className='empty-message'>NO ITEMS ADDED TO CART</div>
                    }
                </div>
                <div className='total'>Total: ₹{cartTotal}</div>
            </div>
            <div className='col-md-1'></div>
        </div>
    )
}

export default Checkout;