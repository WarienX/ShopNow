import './checkout-item.style.scss';
import {ReactComponent as UpArrow} from '../../assets/up-arrow.svg';
import {ReactComponent as DownArrow} from '../../assets/down-arrow.svg';
import {ReactComponent as DeleteIcon} from '../../assets/delete2.svg';

const CheckoutItem = ({prod}) => {
    return (
        <div className='checkout-item'>
            <div className='checkout-image'>
                <img alt={`${prod.name}`} src={`${prod.imageUrl}`} />
            </div>
            <h2 className='item-name'>{prod.name}</h2>
            <div className='item-quantity'>
                <UpArrow className='pointer' />
                <span>{prod.quantity}</span>
                <DownArrow className='pointer' />
            </div>
            <span>₹{prod.price}</span>
            <DeleteIcon className='delete pointer' />
        </div>
    )
}

export default CheckoutItem;