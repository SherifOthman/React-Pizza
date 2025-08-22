import { render } from 'preact';
import App from './app.jsx';
import { StrictMode } from 'preact/compat';
import './index.css';
import { Provider } from 'react-redux';
import store from './utils/store.js';

render(
  <StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </StrictMode>,
  document.getElementById('app'),
);
