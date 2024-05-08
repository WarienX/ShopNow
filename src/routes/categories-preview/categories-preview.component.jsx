import './categories-preview.style.scss';

import CategoryPreview from '../../components/category-preview/category-preview.component';
import { useSelector } from 'react-redux';
import { selectCategoriesList } from '../../store/categories/category.selector';

const CategoriesPreview = () => {
    // const { categoriesList } = useContext(ProductsContext);
    const categoriesList = useSelector(selectCategoriesList);
    return (
        <div className='row category-container'>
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