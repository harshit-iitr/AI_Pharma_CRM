import React, { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { store } from './store';
import './index.css';
import { LanguageProvider } from './context/LanguageContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import App from './App.jsx';

const getExchangeBasename = () => {
  const path = window.location.pathname;
  if (path.startsWith('/oldnew/hisoft_f/frontend/exchange/dist')) return '/oldnew/hisoft_f/frontend/exchange/dist';
  if (path.startsWith('/exchange')) return '/exchange';
  return '/';
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <LanguageProvider>
        <ToastProvider>
          <BrowserRouter basename={getExchangeBasename()}>
            <App />
          </BrowserRouter>
        </ToastProvider>
      </LanguageProvider>
    </Provider>
  </StrictMode>,
);

// Register PWA Service Worker
if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  });
}
