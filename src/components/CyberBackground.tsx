import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import './CyberBackground.css';

interface Popup {
  id: number;
  x: number;
  y: number;
  type: 'cmd' | 'warning' | 'skull';
  title: string;
}

const POPUP_TYPES: ('cmd' | 'warning' | 'skull')[] = ['cmd', 'warning', 'skull'];

export default function CyberBackground() {
  const [popups, setPopups] = useState<Popup[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setPopups((prev) => {
        // Утримуємо не більше 2 вікон одночасно, щоб не захаращувати екрани
        if (prev.length >= 2) {
          return prev.slice(1);
        }

        const randomType = POPUP_TYPES[Math.floor(Math.random() * POPUP_TYPES.length)];
        
        // Вибираємо бік: ліво чи право (50/50)
        const isLeft = Math.random() > 0.5;
        
        // Чітко затискаємо вікна у бокових зонах екрана:
        // Лівий бік: від 1% до 12% ширини екрана
        // Правий бік: від 85% до 94% ширини екрана
        const randomX = isLeft 
          ? Math.floor(Math.random() * 11) + 1 
          : Math.floor(Math.random() * 9) + 85;

        // По висоті: від 20% до 65% (тримаємось посередині висоти екрана, чітко між шапкою та футером)
        const randomY = Math.floor(Math.random() * 45) + 20;

        const newPopup: Popup = {
          id: Date.now(),
          x: randomX,
          y: randomY,
          type: randomType,
          title: randomType === 'skull' 
            ? 'SYSTEM_CORRUPTED' 
            : randomType === 'warning' 
            ? 'CRITICAL_ALERT 0x00F8' 
            : 'cmd.exe // root',
        };

        return [...prev, newPopup];
      });
    }, 6500); // Інтервал появи

    return () => clearInterval(interval);
  }, []);

  const closePopup = (id: number) => {
    setPopups((prev) => prev.filter((p) => p.id !== id));
  };

  // Рендеруємо вспливаючі вікна в body через Portal, щоб вони мали position: fixed вірно
  const popupPortal = createPortal(
    <>
      {popups.map((popup) => (
        <div
          key={popup.id}
          className={`cyber-popup popup-${popup.type}`}
          style={{ left: `${popup.x}%`, top: `${popup.y}%` }}
        >
          <div className="popup-header">
            <span>[{popup.title}]</span>
            <button className="popup-close" onClick={() => closePopup(popup.id)}>×</button>
          </div>

          <div className="popup-body">
            {popup.type === 'skull' && (
              <div className="skull-content">
                <pre className="ascii-skull">
{`   ☠ ☠ ☠
   ☠ ☠ ☠ ☠ ☠
      ☠ ☠ ☠   `}
                </pre>
                <div className="warning-text">SYSTEM OVERRIDE DETECTED</div>
              </div>
            )}

            {popup.type === 'warning' && (
              <div className="warning-content">
                <span className="warning-icon">⚠</span>
                <p>MEMORY LEAK AT 0x7FFF98A</p>
                <div className="progress-bar-mini">
                  <div className="progress-fill"></div>
                </div>
              </div>
            )}

            {popup.type === 'cmd' && (
              <div className="cmd-content">
                <p>&gt; ping null_host -t</p>
                <p>&gt; packet loss: 99.8%</p>
                <p className="glitch-line">&gt; ERROR: CORRUPTED_SECTOR</p>
              </div>
            )}
          </div>
        </div>
      ))}
    </>,
    document.body
  );

  return (
    <>
      <div className="cyber-bg-overlay">
        <div className="bg-glitch-grid"></div>
        <div className="bg-noise"></div>
      </div>
      {popupPortal}
    </>
  );
}