import './shop.style.scss';
import { Route, Routes } from 'react-router-dom';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CategoriesPreview from '../categories-preview/categories-preview.component';
import CategoriesItems from '../categories-items/categories-tems.component';
import { getCategoriesListStart } from '../../store/categories/category.action';
import { selectCategoriesLoadingState } from '../../store/categories/category.selector';
import Spinner from '../../components/spinner/spinner.component';

const ShopNow = () => {
    const dispatch = useDispatch();
    const isLoading = useSelector(selectCategoriesLoadingState);

    useEffect(() => {
        dispatch(getCategoriesListStart());
    },[dispatch]);

    return (
        <Routes>
            <Route index element={isLoading === true ? <Spinner /> : <CategoriesPreview />} />
            <Route path=":category" element={isLoading === true ? <Spinner /> : <CategoriesItems />} />
        </Routes>
    )
}

export default ShopNow;