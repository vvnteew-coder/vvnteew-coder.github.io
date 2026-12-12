import {
  Header,
  Footer,
  ScrollToTop,
  ReadingProgress,
  DynamicBackground
} from './components/layout';
import {
  Hero,
  Team,
  Articles,
  Didactic,
  Comments
} from './components/sections';
import './styles/global.css';

function App() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>

      <DynamicBackground />
      <ReadingProgress />
      <Header />
      <ScrollToTop />

      <main id="main-content" role="main">
        <Hero />
        <Team />
        <Articles />
        <Didactic />
        <Comments />
      </main>

      <Footer />
    </>
  );
}

export default App;
