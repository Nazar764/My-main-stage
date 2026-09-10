import Map from './components/map';
import Home from './components/home';
import Contact from './components/contact';
import CyberBackground from './components/CyberBackground';
import './App.css';

export default function App() {
  return (
    <>
      {/* Фоновий ефект - поза контентом на весь екран */}
      <CyberBackground />

      <div className="terminal-shell page-boot-in">
        {/* Основні блоки сайту */}
        <Map />
        <Home />
        <Contact />
      </div>
    </>
  );
}