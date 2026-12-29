import Header from './partials/Header';
import Footer from './partials/Footer';
import Lorem from './parts/Lorem';

export default function App() {
  return <>
    <Header />
    <main>
      <h2>Hello world!</h2>
      <Lorem paragraphCount={3} />
    </main>
    <Footer />
  </>;
}