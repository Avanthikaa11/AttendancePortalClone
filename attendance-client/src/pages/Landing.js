// src/pages/Landing.jsx
import React from 'react';
import Navbar from '../components/Navbar';

export default function Landing() {
  return (
    <div className="landing-root">
      <Navbar />

      <main>
        <section className="hero">
          <div className="lp-container hero-grid">
            <div className="hero-left">
              <h1 className="headline">Revolutionary Face Recognition Attendance System</h1>
              <p className="sub">Eliminate buddy punching, save time, and get accurate attendance data with our AI-powered facial recognition technology.</p>

              <div className="hero-cta">
                <a className="btn primary" href="/employee-login">Try Demo</a>
                <a className="btn ghost" href="/pricing">View Plans</a>
              </div>
            </div>

            <div className="hero-right">
              <div className="hero-image-wrap">
                <img src={`${process.env.PUBLIC_URL}/assets/hero.jpg`} alt="hero" className="hero-image" />
              </div>
            </div>
          </div>
        </section>

        {/* Features grid */}
        <section className="section features">
          <div className="lp-container">
            <h2 className="section-title">Advanced Features for Modern Workforce</h2>
            <div className="cards">
              <article className="card"><h3>Secure Face Recognition</h3><p>Accurate recognition with liveness checks.</p></article>
              <article className="card"><h3>Real-time Tracking</h3><p>Location-tagged attendance & reports.</p></article>
              <article className="card"><h3>Advanced Analytics</h3><p>Reports for HR and management.</p></article>
              <article className="card"><h3>Mobile App</h3><p>Check-in via mobile with face or QR.</p></article>
              <article className="card"><h3>HR Integrations</h3><p>Sync with payroll and HR systems.</p></article>
              <article className="card"><h3>Automated Alerts</h3><p>Notifications for anomalies.</p></article>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section className="section how">
          <div className="lp-container">
            <h2 className="section-title">How It Works</h2>
            <div className="steps">
              <div className="step"><div className="num">1</div><h4>Setup</h4><p>Register org & add employees.</p></div>
              <div className="step"><div className="num">2</div><h4>Enroll</h4><p>Capture employee faces (few seconds).</p></div>
              <div className="step"><div className="num">3</div><h4>Verify</h4><p>Scan faces to mark attendance.</p></div>
              <div className="step"><div className="num">4</div><h4>Analyze</h4><p>View reports & export data.</p></div>
            </div>
          </div>
        </section>

        {/* Pricing teaser */}
        <section className="section pricing-teaser">
          <div className="lp-container">
            <h2 className="section-title">Simple, Transparent Pricing</h2>
            <div className="pricing-cards">
              <div className="price-card"><h3>Starter</h3><p className="price">$0.99 / user/month</p><button className="btn ghost">Get Started</button></div>
              <div className="price-card popular"><h3>Professional</h3><p className="price">$4.99 / user/month</p><button className="btn primary">Get Started</button></div>
              <div className="price-card"><h3>Enterprise</h3><p className="price">$7.99 / user/month</p><button className="btn ghost">Contact Sales</button></div>
            </div>
          </div>
        </section>

        {/* Testimonials / CTA / FAQ */}
        <section className="section cta-large">
          <div className="lp-container cta-inner">
            <h3>Ready to Transform Your Attendance Management?</h3>
            <p>Try free trial or request a demo.</p>
            <div style={{marginTop:12}}>
              <a className="btn primary" href="/pricing">Start Free Trial</a>
              <a className="btn ghost" href="/contact" style={{marginLeft:10}}>Request Demo</a>
            </div>
          </div>
        </section>

        <footer className="footer">
          <div className="lp-container footer-grid">
            <div>
              <img src={`${process.env.PUBLIC_URL}/assets/logo.svg`} alt="logo" className="logo" />
              <p>Smart attendance for education & enterprises.</p>
            </div>
            <div><h4>Product</h4><a href="/pricing">Pricing</a></div>
            <div><h4>Company</h4><a href="/about">About</a></div>
            <div><h4>Contact</h4><a href="/contact">Contact us</a></div>
          </div>
          <div className="lp-container copyright">© {new Date().getFullYear()} Smart Attendance System</div>
        </footer>
      </main>
    </div>
  );
}
