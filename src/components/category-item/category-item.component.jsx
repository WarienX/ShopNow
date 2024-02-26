import './category-item.style.scss';
import { Link } from 'react-router-dom';

const CategoryItem = ({id, title, imageUrl}) => {

    return (
        <div className="category" style={{
          backgroundImage: `url(${imageUrl})`,
        }}>
          <Link to={`shop/${title.toLowerCase()}`}>
          <div className="category-body">
            <h2 className="title">{title}</h2>
          </div>
          <div className="category-bg">
            <h2 className="title">{title}</h2>
          </div>
          </Link>
        </div>
      )

}

export default CategoryItem;