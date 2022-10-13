import './cart-item.style.scss';

const CartItem = ({prod}) => {
    return (
        <div className='cart-item'>
            <div className='item-image'>
                <img alt={`${prod.name}`} src={`${prod.imageUrl}`} />
            </div>
            <div className='item-data'>
                <h2>{prod.name}</h2>
                <span>{prod.quantity} x ₹{prod.price}</span>
            </div>
        </div>
    )
}

export default CartItem;