import { useLoaderData, Link } from 'react-router';
import Lorem from "../parts/Lorem";


export default function Products() {

  // useLoaderData - what the loader in routes.jsx
  // for the product page route returns
  const products = useLoaderData();

  return <>
    <h2>Våra produkter</h2>
    <section className="product-list">
      {products.map(({ id, slug, title, description }) =>
        <article key={id}>
          <Link to={`/produkt/${slug}`}>
            <h3>{title}</h3>
            <img src={`/images/${id}.jpg`} />
            <p>{description}</p>
            <Lorem paragraphCount={1} />
          </Link>
        </article>
      )}
    </section>
  </>;
}