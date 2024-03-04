import { useEffect } from "react";
import { useDispatch } from 'react-redux';
import { createUserDoc, onAuthStateChangedListener } from "./utils/firebase/firebase.utlis";
import { Route, Routes } from 'react-router-dom';
import './app.style.scss';
import Checkout from './components/checkout/checkout.component';
import NavigationBar from './components/navigation/navigation.component';
import Home from './routes/home/home.component';
import ShopNow from './routes/shop/shop.component';
import SignIn from './routes/sign-in/sign-in.component';
import { setCurrentUser } from "./store/user/user.action"

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = onAuthStateChangedListener((user) => {
        console.log(user);
        if (user != null) {
            createUserDoc(user);
        }
        dispatch(setCurrentUser(user));
    })

    return unsubscribe;
}, [])

  return (
    <Routes>
      <Route path='/' element={<NavigationBar />}>
        <Route index element={<Home />} />
        <Route path='shop/*' element={<ShopNow />} />
        <Route path='sign-in' element={<SignIn />} />
        <Route path='checkout' element={<Checkout />} />
      </Route>
    </Routes>
  );
}

export default App;
