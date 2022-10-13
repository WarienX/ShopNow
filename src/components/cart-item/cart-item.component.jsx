import './cart-item.style.scss';

const CartItem = ({prod}) => {
    return (
        <div className='cart-item'>
            <h2>{prod.name}</h2>
            <span>{prod.quantity}</span>
        </div>
    )
}

export default CartItem;