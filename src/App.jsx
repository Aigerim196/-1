import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import About from './components/About/About';
import History from './components/History/History';
import Director from './components/Director/Director';
import Achievements from './components/Achievements/Achievements';
import Teachers from './components/Teachers/Teachers';
import Testimonials from './components/Testimonials/Testimonials';
import Gallery from './components/Gallery/Gallery';
import News from './components/News/News';
import Admission from './components/Admission/Admission';
import FAQ from './components/FAQ/FAQ';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton';

function App() {
  return (
    <ThemeProvider>
      <Navbar />
      
      <main>
        <Hero />
        <About />
        <History />
        <Director />
        <Achievements />
        <Teachers />
        <Testimonials />
        <Gallery />
        <News />
        <Admission />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </ThemeProvider>
  );
}

export default App;
