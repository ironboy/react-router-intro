import { useLoaderData, useParams } from 'react-router';
import Lorem from '../parts/Lorem';
import NotFound404 from './NotFound404';

export default function ProductDetail() {

  // read all products (an array of objects from the loader)
  const products = useLoaderData();
  // get the param slug from the route/url
  const { slug } = useParams();
  // find the product with the correct slug and destructure
  // (since destructring fails on undefined - if the product 
  // is not found use an empty object instead)
  const { id, title, description } =
    products.find(product => product.slug === slug) || {};

  // using a ternary operator 
  // if the id exists show the product,
  // otherwise show "Hittade ej produkten!"
  return <section className="product-detail">
    {id ? <article>
      <h3>{title}</h3>
      <img src={`/images/${id}.jpg`} />
      <p>{description}</p>
      <Lorem paragraphCount={1} />
    </article> :
      <NotFound404 />
    }
  </section>;
};