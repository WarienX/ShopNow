import { Fragment, useContext } from 'react';
import { Link, Outlet } from 'react-router-dom';
import './navigation.style.scss';
import { ReactComponent as ShopLogo} from '../../assets/online-shop-svgrepo-com.svg'
import { UserContext } from '../../contexts/user.context';
import { signOutUser } from '../../utils/firebase/firebase.utlis';
import CartIcon from '../cart-icon/cart-icon.component';

const NavigationBar = () => {
    const { currentUser } = useContext(UserContext);

    return (
        <Fragment>
            <div className='custom-navbar'>
                <Link to='/'>
                    <ShopLogo className='logo' />
                </Link>
                <div className='navitems'>
                    <Link className='nav-link' to='/shop'>
                        SHOP
                    </Link>
                    {
                        currentUser ? (
                            <span className='nav-link sign-out' onClick={signOutUser}>
                                SIGN OUT
                            </span>
                        ) : (
                            <Link className='nav-link sign-in' to='/sign-in'>
                                SIGN IN
                            </Link>
                        )
                    }
                    <Link to='/'>
                        <CartIcon className='cart-icon' />
                    </Link>
                </div>
            </div>
            <Outlet />
        </Fragment>
    )
}

export default NavigationBar;