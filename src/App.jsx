import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Hero from './features/Hero/Hero';
import TrustLogos from './features/TrustLogos/TrustLogos';
import WhyUs from './features/WhyUs/WhyUs';
import About from './features/About/About';
import Products from './features/Products/Products';
import News from './features/News/News';
import Contact from './features/Contact/Contact';

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustLogos />
        <WhyUs />
        <About />
        <Products />
        <News />
        <Contact />
      </main>
      <Footer />
    </>
  );
};

export default App;
