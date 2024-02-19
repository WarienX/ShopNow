import './category-item.style.scss';

const CategoryItem = ({id, title, imageUrl}) => {

    return (
        <div className="category" style={{
          backgroundImage: `url(${imageUrl})`,
        }}>
          <div className="category-body">
            <h2 className="title">{title}</h2>
          </div>
          <div className="category-bg">
            <h2 className="title">{title}</h2>
          </div>
        </div>
      )

}

export default CategoryItem;