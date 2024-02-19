import './cart-item.style.scss';

const CartItem = ({prod}) => {
    return (
        <div className='cart-item' key={prod.pk}>
            <div className='item-image'>
                <img alt={`${prod.name}`} src={`${prod.images[0].url}`} />
            </div>
            <div className='item-data'>
                <h2>{prod.name}</h2>
                <span>{prod.quantity} x ₹{prod.price.value}</span>
            </div>
        </div>
    )
}

export default CartItem;