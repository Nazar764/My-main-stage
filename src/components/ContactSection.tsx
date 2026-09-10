export default function ContactSection() {
  return (
    <section id="contact" className="cyber-module">
      <div className="section-header">
        <span className="bracket">[</span> 05. CONTACT_COMM_CHANNEL <span className="bracket">]</span>
      </div>
      <div className="contact-terminal-box">
        <div className="card-title">[ SECURE_TRANSMISSION ]</div>
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label>&gt; YOUR_IDENTIFIER:</label>
            <input type="text" placeholder="name / handle..." />
          </div>
          <div className="form-group">
            <label>&gt; RETURN_FREQUENCY (EMAIL):</label>
            <input type="email" placeholder="email@domain.com..." />
          </div>
          <div className="form-group">
            <label>&gt; TRANSMISSION_PAYLOAD:</label>
            <textarea rows={4} placeholder="Type your message here..."></textarea>
          </div>
          <button type="submit" className="terminal-btn">[ SEND_SIGNAL ]</button>
        </form>
      </div>
    </section>
  );
}