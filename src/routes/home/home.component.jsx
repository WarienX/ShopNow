import CategoriesList from '../../components/categories-list/categories-list.component';
import '../../app.style.scss';
import { useContext } from 'react';
import { ProductsContext } from '../../contexts/products.context';

const Home = () => {

  const { categoriesList } = useContext(ProductsContext);

  return (
    <div className="App">
      <CategoriesList categories={categoriesList} />
    </div>
  );
}

export default Home;