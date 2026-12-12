import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter} from 'react-router-dom';
import '@fontsource-variable/unbounded';
import '@fontsource-variable/onest';
import './index.css';
import App from './App';
import UserContextProvider from './Context/User';
import {Provider} from 'react-redux';
import store from './redux/store';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <UserContextProvider>
          <App />
        </UserContextProvider>
      </Provider>
    </BrowserRouter>
  </React.StrictMode>,
);
