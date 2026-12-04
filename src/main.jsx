import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './App.jsx';
import BundleProvider from './context/BundleProvider.jsx';

import './assets/css/global.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BundleProvider>
      <App />
    </BundleProvider>
  </StrictMode>
);
