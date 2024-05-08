// import { compose, applyMiddleware } from 'redux';
import { configureStore } from '@reduxjs/toolkit';
import storage from 'redux-persist/lib/storage';

import { rootReducer } from './root-reducer';
import { persistReducer, persistStore } from 'redux-persist';
import { loggerMiddleware } from './middleware/logger';
import createSagaMiddleware from 'redux-saga';
import { rootSaga } from './root-saga';

const persistConfig = {
    key: 'root',
    storage,
    whitelist: ['cart']
}

const sagaMiddleware = createSagaMiddleware();
const persistedReducer = persistReducer(persistConfig, rootReducer);

const middlewares = [process.env.NODE_ENV !== "production" && loggerMiddleware, sagaMiddleware].filter(Boolean);
// const composedEnhancers = compose(applyMiddleware(...middlewares))

export const store = configureStore({
    reducer: persistedReducer,
    middleware: () => middlewares
});

sagaMiddleware.run(rootSaga);

export const persistor = persistStore(store);