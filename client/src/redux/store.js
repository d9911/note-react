import { configureStore } from '@reduxjs/toolkit';
import rootReducer from './reducers/root';

// configureStore already includes thunk and Redux DevTools
const store = configureStore({ reducer: rootReducer });

export default store;
