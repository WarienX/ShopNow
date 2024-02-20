import { Fragment } from 'react';
import ShopItem from '../shop-item/shop-item.component';
import './category-preview.style.scss';

const CategoryPreview = ({category}) => {
    return (
        <Fragment key={category.categoryCode}>
            <h2 key={category.categoryCode}><span>{category.title.toUpperCase()}</span></h2>
            <div className='shop-list'>
                {
                    category.items.filter((_, pos) => pos < 4).map(prod => (
                        <ShopItem key={prod.pk} prod={prod} />
                    ))
                }
            </div>
        </Fragment>
    )
}

export default CategoryPreview;