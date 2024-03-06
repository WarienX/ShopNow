import CategoriesList from '../../components/categories-list/categories-list.component';
import '../../app.style.scss';
import { useEffect } from 'react';
import { getShopCategoriesDocs } from '../../utils/firebase/firebase.utlis';
import { setCategoriesList } from '../../store/categories/category.action';
import { useDispatch, useSelector } from 'react-redux';
import { selectCategoriesList } from '../../store/categories/category.selector';

const Home = () => {
  const dispatch = useDispatch();
  // const { categoriesList } = useContext(ProductsContext);
  const categoriesList = useSelector(selectCategoriesList);

  useEffect(() => {
    const getCategories = async () => {
        const categoriesList = await getShopCategoriesDocs();
        console.log(categoriesList);
        dispatch(setCategoriesList(categoriesList));
    }

    getCategories();
  },[]);

  return (
    <div className="App">
      <CategoriesList categories={categoriesList} />
    </div>
  );
}

export default Home;