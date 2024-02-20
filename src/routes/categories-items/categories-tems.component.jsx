import { Fragment, useContext } from "react";
import { useParams } from "react-router-dom";
import ShopItem from "../../components/shop-item/shop-item.component";
import { ProductsContext } from "../../contexts/products.context";

const CategoriesItems = () => {
    const { category } = useParams()

    const { categoriesList } = useContext(ProductsContext);
    return (
        categoriesList.filter((catg) => catg === category).map((category) => (
            <Fragment key={category.categoryCode}>
                <h2 key={category.categoryCode}><span>{category.title.toUpperCase()}</span></h2>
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