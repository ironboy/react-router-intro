import Header from './Header';
import Footer from './Footer';
import Lorem from './Lorem';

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