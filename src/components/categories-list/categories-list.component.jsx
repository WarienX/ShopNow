import CategoryItem from '../category-item/category-item.component';
import './categories-list.style.scss';

const CategoriesList = ({categories}) => {
    return (
        <div className="categories-grid">
        {categories.map(({id, title, imageUrl}) => {
          return <CategoryItem key={`catg${id}`} title={title} imageUrl={imageUrl} />
        })}
      </div>
    )
}

export default CategoriesList;