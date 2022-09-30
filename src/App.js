import { Route, Routes } from 'react-router-dom';
import './app.style.scss';
import NavigationBar from './components/navigation/navigation.component';
import Home from './routes/home/home.component';
import ShopNow from './routes/shop/shop.component';
import SignIn from './routes/sign-in/sign-in.component';

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<NavigationBar />}>
        <Route index element={<Home />} />
        <Route path='shop' element={<ShopNow />} />
        <Route path='sign-in' element={<SignIn />} />
      </Route>
    </Routes>
  );
}

export default App;
