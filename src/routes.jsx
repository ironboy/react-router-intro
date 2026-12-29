import Start from './pages/Start.jsx';
import AboutUs from './pages/AboutUs.jsx';
import Products from './pages/Products.jsx';
import NotFound404 from './pages/NotFound404.jsx';

export default [
  {
    path: '/',
    label: 'Start',
    element: <Start />
  },
  {
    path: '/om-oss',
    label: 'Om oss',
    element: <AboutUs />
  },
  {
    path: '/produkter',
    label: 'Produkter',
    element: <Products />
  },
  {
    // Catch all, missing page
    path: '*',
    element: <NotFound404 />
  }
];