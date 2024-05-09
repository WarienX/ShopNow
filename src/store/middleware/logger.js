export const loggerMiddleware = (store) => (next) => (action) => {
    if (!action.type) {
        return next(action);
    }

    console.log(`Type: ${action.type}`);
    console.log(`Payload: ${action.payload}`);
    // console.log(`currentState: ${JSON.stringify(store.getState())}`);

    next(action);

    // console.log(`Next State: ${JSON.stringify(store.getState())}`);
}