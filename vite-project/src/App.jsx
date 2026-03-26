import Header from './components/Header';
import Footer from './components/Footer';
import CallToAction from './components/CallToAction';
import ProfilePicture from './components/ProfilePicture';
import ProductList from './components/ProductList';

export default function App() {
  return (
    <>
      <Header />

      <main style={{ padding: '2rem', textAlign: 'center' }}>
        <h2>Bem-vindo à loja</h2>

        <ProfilePicture />
        <ProductList />
        <CallToAction />
      </main>

      <Footer />
    </>
  );
}