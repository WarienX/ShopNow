import './checkout-item.style.scss';
import {ReactComponent as UpArrow} from '../../assets/up-arrow.svg';
import {ReactComponent as DownArrow} from '../../assets/down-arrow.svg';
import {ReactComponent as DeleteIcon} from '../../assets/delete2.svg';
import { useContext } from 'react';
import { CartContext } from '../../contexts/cart.context';

const CheckoutItem = ({prod}) => {

    const { addToCart, deleteCartItem, deleteItem } = useContext(CartContext);

    return (
        <div className='checkout-item' key={prod.pk}>
            <div className='checkout-image'>
                <img alt={`${prod.name}`} src={`${prod.images[0].url}`} />
            </div>
            <h2 className='item-name'>{prod.name}</h2>
            <div className='item-quantity'>
                <UpArrow className='pointer up' onClick={() => addToCart(prod)} />
                <span>{prod.quantity}</span>
                <DownArrow className='pointer down' onClick={() => deleteCartItem(prod)} />
            </div>
            <span>₹{prod.price.value}</span>
            <DeleteIcon className='delete pointer' onClick={() => deleteItem(prod)} />
        </div>
    )
}

export default CheckoutItem;