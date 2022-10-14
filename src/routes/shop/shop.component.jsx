import './shop.style.scss';
import { Fragment, useContext } from 'react';
import { ProductsContext } from '../../contexts/products.context';
import ShopItem from '../../components/shop-item/shop-item.component';

const ShopNow = () => {
    const { categoriesList } = useContext(ProductsContext);

    return (
        <div className='shop-container row'>
            <div className='col-md-1'></div>
            <div className='col-md-10'>
                {
                    categoriesList.map((category) => (
                        <Fragment key={category.categoryCode}>
                            <h2 key={category.categoryCode}>{category.title}</h2>
                            <div className='shop-list'>
                                {
                                    /* category.items.map(prod => (
                                      <h2 key={prod.pk}>{prod.name}</h2>  
                                    )) */
                                    category.items.map(prod => (
                                        <ShopItem key={prod.pk} prod={prod} />
                                    ))
                                }
                            </div>
                        </Fragment>
                    ))
                }
            </div>
            <div className='col-md-1'></div>
        </div>
    )
}

export default ShopNow;