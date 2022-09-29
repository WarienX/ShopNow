import { Fragment, useContext } from 'react';
import { Link, Outlet } from 'react-router-dom';
import './navigation.style.scss';
import { ReactComponent as ShopLogo} from '../../assets/online-shop-svgrepo-com.svg'
import { UserContext } from '../../contexts/user.context';

const NavigationBar = () => {
    const { currentUser } = useContext(UserContext);
    console.log(currentUser);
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
                    <Link className='nav-link' to='/sign-in'>
                        SIGN IN
                    </Link>
                </div>
            </div>
            <Outlet />
        </Fragment>
    )
}

export default NavigationBar;