import Map from './components/map';
import Home from './components/home';
import ProjectsSection from './components/ProjectsSection';
import ServicesSection from './components/ServicesSection';
import Contact from './components/contact';
import CyberBackground from './components/CyberBackground';

import './App.css';

export default function App() {
  return (
    <div className="app-viewport">
      <Map />
      <CyberBackground />
      <div className="terminal-shell page-boot-in">
        <Home />
        <ProjectsSection />
        <ServicesSection />

      </div>
      <Contact />
    </div>
    
  );
}