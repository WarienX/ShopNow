import './categories-preview.style.scss';

import { useContext } from 'react';
import { ProductsContext } from '../../contexts/products.context';
import CategoryPreview from '../../components/category-preview/category-preview.component';

const CategoriesPreview = () => {
    const { categoriesList } = useContext(ProductsContext);
    return (
        <div className='category-container row'>
            <div className='col-md-1'></div>
            <div className='col-md-10'>
                {
                    categoriesList.map((category, index) => (
                        <CategoryPreview key={index} category={category} />
                    ))
                }
            </div>
            <div className='col-md-1'></div>
        </div>
    )    
}

export default CategoriesPreview;