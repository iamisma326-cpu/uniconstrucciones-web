import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div id="app-root">
      {/* 1. Fixed Header Navigation */}
      <Header />

      <main>
        {/* 2. Full-screen Hero Section with 3D House */}
        <Hero />

        {/* 3. About Us with stats counters and simpleParallax */}
        <About />

        {/* 4. Services Grid with 200ms Stagger animations */}
        <Services />

        {/* 4b. Gallery of our team at work */}
        <Gallery />

        {/* 5. Company values with circular gallery */}
        <Portfolio />

        {/* 7. Contact Form with full frontend validations */}
        <Contact />
      </main>

      {/* 8. Modern Footer */}
      <Footer />
    </div>
  );
}
