import Map from './components/map';
import Home from './components/home';
import ProjectsSection from './components/ProjectsSection';
import ServicesSection from './components/ServicesSection';
import Contact from './components/contact';
import LegacyProfile from './components/LegacyProfile';


import './App.css';

export default function App() {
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