import { addItemToCart } from '../../store/cart/cart.reducer';
import { selectCartItems } from '../../store/cart/cart.selector';
import CustomButton from '../button/button.component';
import './shop-item.style.scss';
import { useDispatch, useSelector } from 'react-redux'; // useDispatch,

const ShopItem = ({prod}) => {
    // const { addToCart } = useContext(CartContext);
    const cartItems = useSelector(selectCartItems);
    const dispatch = useDispatch();

    const addToCartListener = (prod) => {
        return () => {
            console.log(`Selected item ${prod.name}`);
            dispatch(addItemToCart({cartItemsList: cartItems, item: prod}));
            window.scrollTo(0, 0);
        }
    }

    return (
        <div className='shop-item' key={prod.pk}>
            <div className='shop-item-child'>
                <img alt={`${prod.name}`} src={`${prod.images[0].url}`} />
                <div className='footer'>
                    <span className='prod-title'>{prod.name}</span>
                    <span className='prod-price'>Price: ₹{prod.price.value}</span>
                </div>
            </div>
            <CustomButton type={"button"} className='btn add-to-cart' label="Add To Cart" onClick={addToCartListener(prod)}></CustomButton>
        </div>
    )
}

export default ShopItem;