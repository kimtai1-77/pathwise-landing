import { useState } from 'react';
import './Landing.css';
import AboutPage from './AboutPage';
import ContactPage from './ContactPage';
import RequestPage from './RequestPage';
import Navbar from './Navbar';
import Btn from './Btn';
import stepOne from '../assets/step-1.png';
import stepTwo from '../assets/step-2.png';
import stepThree from '../assets/step-3.png';
import footerLogo from '../assets/Logos/logo_vertical-inverse.png';
import checkLogo from '@/assets/icons/check-in-shield-2.png';

const linkedInUrl = 'https://www.linkedin.com/company/pathwise-systems/home/?viewAsMember=true';

const Landing = () => {
  const [currentPage, setCurrentPage] = useState('home');

  if (currentPage === 'about') {
    return (
      <AboutPage
        onNavigate={setCurrentPage}
        onBack={() => setCurrentPage('home')}
        onContact={() => setCurrentPage('contact')}
      />
    );
  }

  if (currentPage === 'contact') {
    return (
      <ContactPage onNavigate={setCurrentPage} onBack={() => setCurrentPage('home')} />
    );
  }

  if (currentPage === 'request') {
    return (
      <RequestPage onNavigate={setCurrentPage} onBack={() => setCurrentPage('home')} />
    );
  }

  return (
    <main className="reference-home">
      <Navbar onNavigate={setCurrentPage} />

      <section className="reference-section reference-hero">
        <p className="reference-label">ESSENTIAL EIGHT FOR AUSTRALIAN MSPS</p>
        <h1>
          No more scrambling at renewal - evidence lives in one place, updated and tagged to the control.
        </h1>
        <p>Request demo to see how it works</p>
        <Btn as="button" type="button" variant="primary" onClick={() => setCurrentPage('request')}>
          Request demo
        </Btn>
      </section>

      <section className="reference-section benefits-section">
        <h2>What this means:</h2>
        <ul>
          <li className="benefits-section-check">
            <img src={checkLogo} alt="Check in shield icon" />
            You don’t hunt - evidence lives in one place
          </li>
          <li className="benefits-section-check">
            <img src={checkLogo} alt="Check in shield icon" />
            You’re notified when evidence is about to expire
          </li>
          <li className="benefits-section-check">
            <img src={checkLogo} alt="Check in shield icon" />
             You can now deliver compliance as a recurring service
          </li>
        </ul>
      </section>

      <section className="reference-section reference-list-section">
        <h2>Logging in to 4-5 sources to collect evidence is not the problem. <br /><br />The problem is that:</h2>
        <ol>
          <li>
            Renewal for the 10th client takes exactly as long as the 1st. The man-hours go up. The revenue doesn't.
          </li>
          <li>
            The broker requires evidence, and a wrong answer can void your client's policy retroactively
          </li>
          <li>A checklist item is not evidence. It’s an opinion - and it’s wrong in a week</li>
        </ol>
      </section>

      <section className="reference-section reference-list-section reference-change">
        <div className="reference-change-content">
          <h2>How Pathwise Systems changes it all:</h2>
          <p className="reference-change-copy">
            You produce a record that a broker or auditor would accept instantly because it shows:
          </p>
          <div className="reference-change-details">
            <ul>
              <li className="benefits-section-check">
                <img src={checkLogo} alt="" />
                when it was uploaded
              </li>
              <li className="benefits-section-check">
                <img src={checkLogo} alt="" />
                who approved it
              </li>
              <li className="benefits-section-check">
                <img src={checkLogo} alt="" />
                what existed before it
              </li>
              <li className="benefits-section-check">
                <img src={checkLogo} alt="" />
                how it has changed over time
              </li>
            </ul>
            <div className="reference-change-image">
              <img src={stepOne} alt="Patch applications control with approved evidence and upload details" />
            </div>
          </div>
          <Btn as="button" type="button" variant="primary" onClick={() => setCurrentPage('request')}>
            Request demo
          </Btn>
        </div>
      </section>

       <section className="reference-section reference-which-means">
        <h3>Which means</h3>
        <div className="reference-which-means-arrows" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </section>

      <section id="how-it-works" className="reference-proof" aria-label="A preview of Pathwise">
        <div className="reference-proof-copy">
          <h2>You are able to track the human process, <br />not just the technical evidence.</h2>
        </div>
        <div className="reference-change-steps" aria-label="Evidence records and history">
          <span className="reference-step-number">1</span>
          <div className="reference-change-image">
            <img src={stepOne} alt="Patch applications control with approved evidence and upload details" />
          </div>
          <span className="reference-step-number">2</span>
          <div className="reference-change-image">
            <img src={stepTwo} alt="Multi-factor authentication controls with approved evidence" />
          </div>
          <span className="reference-step-number">3</span>
          <div className="reference-change-image">
            <img src={stepThree} alt="Evidence history showing upload and approval events" />
          </div>
        </div>
      </section>

      <section className="reference-section reference-quote">
        <h2>Because this should not be you:</h2>
        <blockquote>
          “Last renewal we had a carrier come back three days before the deadline asking for backup
          retention proof and we were the ones digging through two platforms at 9pm to piece it together.”
        </blockquote>
      </section>

      <section className="reference-section reference-final-cta">
        <h2>Be the MSP who doesn't scramble</h2>
        <Btn as="button" type="button" variant="primary" onClick={() => setCurrentPage('request')}>
          Request demo
        </Btn>
      </section>

      <footer className="reference-footer">
        <div className="reference-footer-main">
          <div className="reference-footer-brand">
            <img className="reference-footer-mark" src={footerLogo} alt="Pathwise Systems" />
          </div>
          <div className="reference-footer-bottom">
            <span>© 2026 Pathwise Systems. All rights reserved.</span>
          </div>
          <div className="reference-footer-actions">
            <a
              className="reference-footer-linkedin"
              href={linkedInUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Pathwise Systems on LinkedIn"
            >
              <span aria-hidden="true">in</span>
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
};

export default Landing;
