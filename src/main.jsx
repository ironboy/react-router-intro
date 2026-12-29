import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';

import './index.css';
import App from './App.jsx';

import Start from './pages/Start.jsx';
import AboutUs from './pages/AboutUs.jsx';
import Products from './pages/Products.jsx';
import NotFound404 from './pages/NotFound404.jsx';

// setting up react router routes
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '/',
        element: <Start />
      },
      {
        path: '/om-oss',
        element: <AboutUs />
      },
      {
        path: '/produkter',
        element: <Products />
      },
      {
        // Catch all, missing page
        path: '*',
        element: <NotFound404 />
      }
    ]
  }
]);

createRoot(document.querySelector('#root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
