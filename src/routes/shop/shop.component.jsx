import './shop.style.scss';
import { useContext } from 'react';
import { ProductsContext } from '../../contexts/products.context';
import ShopItem from '../../components/shop-item/shop-item.component';

const ShopNow = () => {
    const { products } = useContext(ProductsContext);

    const addToCartListener = (prod) => {
        console.log(`Selected item ${prod.name}`);
    }

    return (
        <div className='shop-container row'>
            <div className='col-md-1'></div>
            <div className='col-md-10'>
                <div className='shop-list'>
                    {
                        products.map(prod => (
                            <ShopItem key={prod.id} prod={prod} onClickListener={addToCartListener(prod)} />
                        ))
                    }
                </div>
            </div>
            <div className='col-md-1'></div>
        </div>
    )
}

export default ShopNow;