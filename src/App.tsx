import { useEffect } from 'react';
import Map from './components/map';
import Home from './components/home';
import ProjectsSection from './components/ProjectsSection';
import ServicesSection from './components/ServicesSection';
import Contact from './components/contact';
import LegacyProfile from './components/LegacyProfile';

import './App.css';

export default function App() {
  // Примусово скидаємо скролл на самий верх при завантаженні/оновленні сторінки
  useEffect(() => {
    window.scrollTo(0, 0);
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
  }, []);

  return (
    <div className="app-viewport">
      <Map />
      <div className="terminal-shell page-boot-in">
        <Home />
        <LegacyProfile />
        <ServicesSection />
        <ProjectsSection />
      </div>
      <Contact />
    </div>
  );
}