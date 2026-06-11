import { useState } from 'react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <header className="page-header">
        <div className="container">
          <div className="eyebrow" style={{ display: 'flex', justifyContent: 'center' }}>Get in Touch</div>
          <h1 className="page-title">Questions, or <span className="accent">say hello</span></h1>
          <p className="page-lead center">For orders, head to the shop. For anything else, send us a message — we usually reply within the day.</p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="product-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginBottom: 56 }}>
            <div className="product-card" style={{ textAlign: 'center' }}>
              <div className="category-tag" style={{ textAlign: 'center' }}>Phone / WhatsApp</div>
              <h4 style={{ color: 'var(--gold)', direction: 'ltr' }}>+968 9XXX XXXX</h4>
            </div>
            <div className="product-card" style={{ textAlign: 'center' }}>
              <div className="category-tag" style={{ textAlign: 'center' }}>Email</div>
              <h4 style={{ color: 'var(--gold)' }}>hello@purebeyondthebean.com</h4>
            </div>
            <div className="product-card" style={{ textAlign: 'center' }}>
              <div className="category-tag" style={{ textAlign: 'center' }}>Location</div>
              <h4 style={{ color: 'var(--gold)' }}>Muscat, Oman</h4>
            </div>
          </div>

          <div className="form-wrap">
            {submitted ? (
              <div className="form-msg success">Thank you — your message has been received. We'll be in touch soon.</div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className="form-row split-2">
                  <div>
                    <label htmlFor="cname">Name</label>
                    <input id="cname" required />
                  </div>
                  <div>
                    <label htmlFor="cemail">Email</label>
                    <input id="cemail" type="email" required />
                  </div>
                </div>
                <div className="form-row">
                  <label htmlFor="cmessage">Message</label>
                  <textarea id="cmessage" required placeholder="How can we help?" />
                </div>
                <button type="submit" className="btn filled full">Send Message</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
