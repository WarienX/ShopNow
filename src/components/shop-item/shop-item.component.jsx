import CustomButton from '../button/button.component';
import './shop-item.style.scss';

const ShopItem = ({prod, onClickListener}) => {
    return (
        <div className='shop-item'>
            <div className='shop-item-child'>
                <img alt={`${prod.name}`} src={`${prod.imageUrl}`} />
                <div className='footer'>
                    <span className='prod-title'>{prod.name}</span>
                    <span className='prod-price'>Price: {prod.price}</span>
                </div>
            </div>
            <CustomButton type={"button"} className='btn add-to-cart' label="Add To Cart" onClick={onClickListener}></CustomButton>
        </div>
    )
}

export default ShopItem;