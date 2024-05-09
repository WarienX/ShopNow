import './checkout-item.style.scss';
import {ReactComponent as UpArrow} from '../../assets/up-arrow.svg';
import {ReactComponent as DownArrow} from '../../assets/down-arrow.svg';
import {ReactComponent as DeleteIcon} from '../../assets/delete2.svg';
import { addItemToCart, deleteItemFromCart } from '../../store/cart/cart.reducer';
import { useDispatch, useSelector } from 'react-redux';
import { selectCartItems } from '../../store/cart/cart.selector';

const CheckoutItem = ({prod}) => {

    // const { addToCart, deleteCartItem, deleteItem } = useContext(CartContext);
    const cartItems = useSelector(selectCartItems);
    const dispatch = useDispatch()

    return (
        <div className='checkout-item' key={prod.pk}>
            <div className='checkout-image'>
                <img alt={`${prod.name}`} src={`${prod.images[0].url}`} />
            </div>
            <h2 className='item-name'>{prod.name}</h2>
            <div className='item-quantity'>
                <UpArrow className='pointer up' onClick={() => dispatch(addItemToCart({cartItemsList: cartItems, item: prod}))} />
                <span>{prod.quantity}</span>
                <DownArrow className='pointer down' onClick={() => dispatch(deleteItemFromCart({cartItemsList: cartItems, item: prod, deleteItem: false}))} />
            </div>
            <span>₹{prod.price.value}</span>
            <DeleteIcon className='delete pointer' onClick={() => dispatch(deleteItemFromCart({cartItemsList: cartItems, item: prod, deleteItem: true}))} />
        </div>
    )
}

export default CheckoutItem;