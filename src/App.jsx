import Header from './components/Header/Header';
import Cards from './components/Cards/Cards';
import ContactProvider from './components/Contexts/ContactProvider';
export default function App() {
  return (
    <ContactProvider>
      <Header />
      <Cards />
    </ContactProvider>
  );
}
