import './contact.css';

export default function Contact() {
  return (
    <footer className="contact-footer" id="contact">
      <div className="footer-main-row">
        <div className="info-col">
          <p>Phone: +380680942488</p>
          <p>Email: nazar.zelinskiy@gmail.com</p>
        </div>

        <div className="info-col">
          <p>ADDR: 0x4D696E64736574 (OK)</p>
          <p>IP_LOC: 127.0.0.1 (LOCALHOST)</p>
        </div>

        <div className="logo-col">
          <img src="./logo3.png" alt="System Logo" className="footer-logo" />
          <span className="root-status">root@nazar_</span>
        </div>
      </div>

      <div className="copyright-bar">
        © NAZAR. DESIGNING HIGH-INTEGRITY CONSOLE INTERFACES SINCE 2018.
      </div>
    </footer>
  );
}