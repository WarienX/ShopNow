/* import { getShopCategoriesDocs } from "../../utils/firebase/firebase.utlis";

export const getCategoriesListAsync = () => {
    return async function(dispatch) {
        dispatch(getCategoriesListStart());
        try {
            const categoriesList = await getShopCategoriesDocs();
            console.log(categoriesList);
            dispatch(getCategoriesListSuccess(categoriesList));
        } catch (error) {
            dispatch(getCategoriesListFailed(error));
        }
    }
} */