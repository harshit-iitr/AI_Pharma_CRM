import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { HelmetProvider } from 'react-helmet-async'
import './index.css'
import './styles/dynamics365.css'
import './styles/header-widgets.css'
import App from './App.jsx'
import './styles/responsive.css'

const getBasename = () => {
  const path = window.location.pathname;
  if (path.startsWith('/oldnew/hisoft_f/frontend/dist')) return '/oldnew/hisoft_f/frontend/dist';
  if (path.startsWith('/oldnew/hisoft_f')) return '/oldnew/hisoft_f';
  return '/';
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter basename={getBasename()}>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>,
)
