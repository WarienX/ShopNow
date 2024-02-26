import CategoryItem from '../category-item/category-item.component';
import './categories-list.style.scss';

/* import womens from "../../assets/ladies_all.jpg"
import mens from "../../assets/men_all.jpg"
import hoodies from "../../assets/men_hoodiessweatshirts.jpeg"
import premium from "../../assets/men_premium_selection.jpg"
import tshiirts from "../../assets/men_tshirts.jpg" */

const CategoriesList = ({categories}) => {
    return (
        <div className="categories-grid">
        {categories.map(({categoryCode, title, imageUrl}) => {
          return <CategoryItem key={`${categoryCode}`} title={title} imageUrl={imageUrl} />
        })}
      </div>
    )
}

export default CategoriesList;