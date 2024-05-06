// import { compose, applyMiddleware } from 'redux';
import { configureStore } from '@reduxjs/toolkit';
import storage from 'redux-persist/lib/storage';

import { rootReducer } from './root-reducer';
import { persistReducer, persistStore } from 'redux-persist';

const loggerMiddleware = (store) => (next) => (action) => {
    if (!action.type) {
        return next(action);
    }

    console.log(`Type: ${action.type}`);
    console.log(`Payload: ${action.payload}`);
    console.log(`currentState: ${JSON.stringify(store.getState())}`);

    next(action);

    console.log(`Next State: ${JSON.stringify(store.getState())}`);
}

const persistConfig = {
    key: 'root',
    storage,
    blacklist: ['user']
}

const persistedReducer = persistReducer(persistConfig, rootReducer);

const middlewares = [loggerMiddleware]
// const composedEnhancers = compose(applyMiddleware(...middlewares))

export const store = configureStore({
    reducer: persistedReducer,
    middleware: () => middlewares
});

export const persistor = persistStore(store);