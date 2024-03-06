import { Fragment, useEffect } from "react";
import { useParams } from "react-router-dom";
import ShopItem from "../../components/shop-item/shop-item.component";
// import { ProductsContext } from "../../contexts/products.context";
import './categories-items.style.scss';
import { useSelector } from 'react-redux';
import { selectCategoriesList } from '../../store/categories/category.selector';

const CategoriesItems = () => {
    const { category } = useParams()

    // const { categoriesList } = useContext(ProductsContext);
    const categoriesList = useSelector(selectCategoriesList);

    useEffect(() => {
        // console.log(`categoriesList ${JSON.stringify(categoriesList)}`)
        window.scrollTo(0, 0);
    })

    return (
        categoriesList.filter((catg) => catg.title.toLowerCase() === category).map((category) => (
            <Fragment key={category.categoryCode}>
                <h2 key={category.categoryCode} className="category-title"><span>{category.title.toUpperCase()}</span></h2>
                <div className='shop-list'>
                    {
                        category.items.map(prod => (
                            <ShopItem key={prod.pk} prod={prod} />
                        ))
                    }
                </div>
            </Fragment>
        ))
    )
}

export default CategoriesItems;