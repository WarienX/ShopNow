import CategoriesList from '../../components/categories-list/categories-list.component';
import '../../app.style.scss';
import { useEffect } from 'react';
import { getCategoriesListAsync } from '../../store/categories/category.reducer';
import { useDispatch, useSelector } from 'react-redux';
import { selectCategoriesList, selectCategoriesLoadingState } from '../../store/categories/category.selector';
import Spinner from '../../components/spinner/spinner.component';

const Home = () => {
  const dispatch = useDispatch();
  // const { categoriesList } = useContext(ProductsContext);
  const categoriesList = useSelector(selectCategoriesList);
  const isLoading = useSelector(selectCategoriesLoadingState);

  useEffect(() => {
    dispatch(getCategoriesListAsync());
  },[dispatch]);

  return (
    <div className="App">
      {
        isLoading === true ? (<Spinner />) : (<CategoriesList categories={categoriesList} />)
      }
    </div>
  );
}

export default Home;