// import { compose, applyMiddleware } from 'redux';
import { configureStore } from '@reduxjs/toolkit';

import { rootReducer } from './root-reducer';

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

const middlewares = [loggerMiddleware]
// const composedEnhancers = compose(applyMiddleware(...middlewares))

export const store = configureStore({
    reducer: rootReducer,
    middleware: () => middlewares
});