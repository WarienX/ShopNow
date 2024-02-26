import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import ShopItem from '../shop-item/shop-item.component';
import './category-preview.style.scss';

const CategoryPreview = ({category}) => {
    return (
        <Fragment key={category.categoryCode}>
            <h2 key={category.categoryCode}><Link to={category.title.toLowerCase()}>{category.title.toUpperCase()}</Link></h2>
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