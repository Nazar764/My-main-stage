import { useState } from 'react';
import './ServicesSection.css';

export default function ServicesSection() {
  // Стан для гортання/перемикання категорій послуг у прайсі
  const [activeTab, setActiveTab] = useState<'dev' | 'backend' | 'systems'>('dev');

  const pricingData = {
    dev: {
      title: '[ FRONTEND & REACT DEVELOPMENT ]',
      items: [
        { name: 'SPA / Landing Page (React, Vite, TS)', price: 'від $150', time: '3-5 днів' },
        { name: 'UI Components & Integration (Figma to Code)', price: 'від $100', time: '2-4 дні' },
        { name: 'Adaptive Layout & Responsive Design', price: 'від $80', time: '2 дні' },
      ]
    },
    backend: {
      title: '[ BACKEND & DATABASES ]',
      items: [
        { name: 'REST API Service (Node.js / Express.js)', price: 'від $120', time: '3-5 днів' },
        { name: 'Database Setup & Schema (Supabase / SQLite)', price: 'від $90', time: '2 дні' },
        { name: 'Full-stack Integration (Auth, CRUD, CSV export)', price: 'від $200', time: '5-7 днів' },
      ]
    },
    systems: {
      title: '[ DEVOPS, LINUX & CLOUD ]',
      items: [
        { name: 'Linux Server Setup & Configuration (Ubuntu)', price: 'від $70', time: '1-2 дні' },
        { name: 'AWS Cloud Deployment (EC2, Terraform)', price: 'від $130', time: '2-3 дні' },
        { name: 'Docker Containerization & Automation', price: 'від $100', time: '2 дні' },
      ]
    }
  };

  return (
    <section className="terminal-section">
      <div className="section-title">[ 04. SERVICES & PRICE_MATRIX ]</div>

      {/* Кнопки для гортання / перемикання прайсу */}
      <div className="price-tabs">
        <button 
          className={`tab-btn ${activeTab === 'dev' ? 'active' : ''}`}
          onClick={() => setActiveTab('dev')}
        >
          &gt; 01_FRONTEND
        </button>
        <button 
          className={`tab-btn ${activeTab === 'backend' ? 'active' : ''}`}
          onClick={() => setActiveTab('backend')}
        >
          &gt; 02_BACKEND_DB
        </button>
        <button 
          className={`tab-btn ${activeTab === 'systems' ? 'active' : ''}`}
          onClick={() => setActiveTab('systems')}
        >
          &gt; 03_DEVOPS_AWS
        </button>
      </div>

      {/* Блок самого прайс-листа, що змінюється */}
      <div className="price-display-box">
        <div className="price-category-title">{pricingData[activeTab].title}</div>
        <div className="price-list">
          {pricingData[activeTab].items.map((service, index) => (
            <div key={index} className="price-item">
              <div className="service-info">
                <span className="service-name">{service.name}</span>
                <span className="service-time">TIME: {service.time}</span>
              </div>
              <div className="service-price-tag">{service.price}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Швидка форма зв'язку / надіслати лист з цього ж блоку */}
      <div className="quick-contact-box">
        <div className="card-subtitle">[ SEND_DIRECT_TRANSMISSION ]</div>
        <form className="mini-form" onSubmit={(e) => { e.preventDefault(); alert('Сигнал надіслано! Назар отримає повідомлення.'); }}>
          <div className="mini-input-group">
            <input type="email" placeholder="enter your email..." required />
            <button type="submit" className="terminal-btn">[ CONNECT ]</button>
          </div>
        </form>
      </div>
    </section>
  );
}