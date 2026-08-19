import { useState } from 'react';
import { FloatingHeader } from './components/FloatingHeader';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Services } from './sections/Services';
import { Differentials } from './sections/Differentials';
import { Scheduling } from './sections/Scheduling';
import { Gallery } from './sections/Gallery';
import { Testimonials } from './sections/Testimonials';
import { FAQ } from './sections/FAQ';
import { Location } from './sections/Location';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { OzonePage } from './pages/OzonePage';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const handleNavigate = (targetId) => {
    const id = targetId.startsWith('#') ? targetId.substring(1) : targetId;
    
    if (currentPage !== 'home') {
      setCurrentPage('home');
      // Wait for re-render before scrolling
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 150);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  return (
    <div className="app-main">
      <FloatingHeader onNavigate={handleNavigate} />

      {currentPage === 'home' ? (
        <main>
          <Hero />
          <About />
          <Services onNavigateToOzonio={() => {
              setCurrentPage('ozonio');
              window.scrollTo(0, 0);
          }} />
          <Differentials />
          <Scheduling />
          <Gallery />
          <Testimonials />
          <FAQ />
          <Location />
        </main>
      ) : (
        <OzonePage 
            onBack={() => {
                setCurrentPage('home');
                setTimeout(() => window.scrollTo(0, document.getElementById('servicos')?.offsetTop || 0), 100);
            }} 
            onSchedule={() => {
                setCurrentPage('home');
                setTimeout(() => document.getElementById('agendamento')?.scrollIntoView({ behavior: 'smooth' }), 100);
            }} 
        />
      )}

      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
