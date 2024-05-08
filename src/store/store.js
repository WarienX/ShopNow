import { configureStore } from '@reduxjs/toolkit';
import storage from 'redux-persist/lib/storage';

import { rootReducer } from './root-reducer';
import { persistReducer, persistStore } from 'redux-persist';
import { loggerMiddleware } from './middleware/logger';
import { thunk } from 'redux-thunk';

const persistConfig = {
    key: 'root',
    storage,
    whitelist: ['cart']
}

const persistedReducer = persistReducer(persistConfig, rootReducer);

const middlewares = [process.env.NODE_ENV !== "production" && loggerMiddleware, thunk].filter(Boolean);
// const composedEnhancers = compose(applyMiddleware(...middlewares))

export const store = configureStore({
    reducer: persistedReducer,
    // middleware: () => middlewares
    middleware: (getDefaultMiddleware) => getDefaultMiddleware({
        serializableCheck: false
    }).concat(middlewares)
});

export const persistor = persistStore(store);