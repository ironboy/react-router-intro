import Start from './pages/Start.jsx';
import AboutUs from './pages/AboutUs.jsx';
import Products from './pages/Products.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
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
    element: <Products />,
    // shown while the loader runs on the initial page load
    hydrateFallbackElement: <div />,
    // a loader that runs before we show the component
    async loader() {
      // load products.json and return the product array
      return await (await fetch('/products.json')).json();
    }
  },
  {
    // : -> a parameter we can read whatever is in the route
    // (it shouldn't actually be ":slug")
    path: '/produkt/:slug',
    element: <ProductDetail />,
    hydrateFallbackElement: <div />,
    async loader() {
      return await (await fetch('/products.json')).json();
    }
  },
  {
    // Catch all, missing page
    path: '*',
    element: <NotFound404 />
  }
];