import './contact.css';

const contactItems = [
  { label: 'PHONE', value: '+380680942488', href: 'tel:+380680942488', icon: '/contact/Phone.jpg' },
  { label: 'EMAIL', value: 'nazar.zelinskiy@gmail.com', href: 'mailto:nazar.zelinskiy@gmail.com', icon: '/contact/email.jpg' },
  { label: 'GITHUB', value: 'NAZAR764', href: 'https://github.com/Nazar764', icon: '/contact/gith.jpg' },
  { label: 'LINKEDIN', value: 'NAZAR ZELINSKIY', href: 'https://www.linkedin.com/in/nazar-zelinskiy-93930b276/', icon: null },
  { label: 'INSTAGRAM', value: '@NAZAR_ZELINSKIY', href: 'https://www.instagram.com/nazar_zelinskiy/', icon: '/contact/inst.jpg' },
  { label: 'YOUTUBE', value: 'CHANNEL LINK PENDING', href: null, icon: '/contact/yt.jpg' },
];

function ContactItem({ item }: { item: (typeof contactItems)[number] }) {
  const content = (
    <>
      {item.icon ? (
        <img className="contact-icon" src={item.icon} alt="" aria-hidden="true" />
      ) : (
        <span className="contact-icon contact-icon-text" aria-hidden="true">in</span>
      )}
      <span>{item.label}: {item.value}</span>
    </>
  );

  return item.href ? (
    <p className="contact-item">
      <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel={item.href.startsWith('http') ? 'noreferrer' : undefined}>
        {content}
      </a>
    </p>
  ) : (
    <p className="contact-item is-unavailable">{content}</p>
  );
}

export default function Contact() {
  return (
    <footer className="contact-footer" id="contact">
      <div className="footer-main-row">
        <div className="info-col">
          {contactItems.slice(0, 2).map((item) => <ContactItem item={item} key={item.label} />)}
          <p>ADDR: 0x4D696E64736574 (OK)</p>
          <p>IP_LOC: 127.0.0.1 (LOCALHOST)</p>
        </div>

        <div className="info-col">
          {contactItems.slice(2).map((item) => <ContactItem item={item} key={item.label} />)}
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