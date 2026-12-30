import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Showreel from './components/Showreel';
import Projects from './components/Projects';
import UiUxShowcase from './components/UiUxShowcase';
import Gallery from './components/Gallery';
import About from './components/About';
import Expertise from './components/Expertise';
import Journey from './components/Journey';
import Contact from './components/Contact';
import ProjectDetail from './components/ProjectDetail';

function HomePage() {
  useEffect(() => {
    document.title = 'Aravindhan P - Motion Graphics Designer | Video Editor | AI Video Editor';

    const prefersReducedMotion = () =>
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const handleSmoothScroll = (e: Event) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const targetId = anchor.getAttribute('href')?.substring(1);
      if (!targetId) return;
      const targetElement = document.getElementById(targetId);
      if (!targetElement) return;
      e.preventDefault();
      const headerHeight = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
      window.scrollTo({
        top: offsetPosition,
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
      });
    };

    document.addEventListener('click', handleSmoothScroll);
    return () => document.removeEventListener('click', handleSmoothScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 overflow-x-clip">
      <Header />
      <main>
        <div className="pt-20">
          <Hero />
        </div>
        <Showreel />
        <Projects />
        <UiUxShowcase />
        <Gallery />
        <About />
        <Expertise />
        <Journey />
        <Contact />
      </main>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/project/:projectId" element={<ProjectDetail />} />
    </Routes>
  );
}

export default App;
