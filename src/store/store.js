// import { compose, applyMiddleware } from 'redux';
import { configureStore } from '@reduxjs/toolkit';
import storage from 'redux-persist/lib/storage';

import { rootReducer } from './root-reducer';
import { persistReducer, persistStore } from 'redux-persist';
import { loggerMiddleware } from './middleware/logger';

const persistConfig = {
    key: 'root',
    storage,
    blacklist: ['user']
}

const persistedReducer = persistReducer(persistConfig, rootReducer);

const middlewares = [process.env.NODE_ENV !== "production" && loggerMiddleware].filter(Boolean);
// const composedEnhancers = compose(applyMiddleware(...middlewares))

export const store = configureStore({
    reducer: persistedReducer,
    middleware: () => middlewares
});

export const persistor = persistStore(store);