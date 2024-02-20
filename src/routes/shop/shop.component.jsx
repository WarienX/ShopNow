import './shop.style.scss';
import { Route, Routes } from 'react-router-dom';
import CategoriesPreview from '../categories-preview/categories-preview.component';
import CategoriesItems from '../categories-items/categories-tems.component';

const ShopNow = () => {

    return (
        <Routes>
            <Route index element={<CategoriesPreview />} />
            <Route path=":category" element={<CategoriesItems />} />
        </Routes>
    )
}

export default ShopNow;