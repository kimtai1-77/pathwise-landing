import { useState } from 'react';
import './Landing.css';
import AboutPage from '@/components/AboutPage';
import ContactPage from '@/components/ContactPage';
import RequestPage from '@/components/RequestPage';
import Navbar from '@/components/Navbar';
import Btn from '@/components/Btn';
import metControlsImg from '@/assets/met-controls.png';
import evidenceHistoryImg from '@/assets/evidence-history.png';
import almostExpiringImg from '@/assets/almost-expiring.png';
import metUnmetImg from '@/assets/met-unmet.png';
import footerLogo from '@/assets/Logos/logo_vertical-inverse.png';
import checkLogo from '@/assets/icons/check-in-shield-2.png';

const linkedInUrl = 'https://www.linkedin.com/company/pathwise-systems/home/?viewAsMember=true';

const Landing = () => {
  const [currentPage, setCurrentPage] = useState('home');

  const navigate = (page) => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    setCurrentPage(page);
  };

  if (currentPage === 'about') {
    return (
      <AboutPage
        onNavigate={navigate}
        onBack={() => navigate('home')}
        onContact={() => navigate('contact')}
      />
    );
  }

  if (currentPage === 'contact') {
    return (
      <ContactPage onNavigate={navigate} onBack={() => navigate('home')} />
    );
  }

  if (currentPage === 'request') {
    return (
      <RequestPage onNavigate={navigate} onBack={() => navigate('home')} />
    );
  }

  return (
    <main className="reference-home">
      <Navbar onNavigate={navigate} />

      <section className="reference-section reference-hero">
        <h6 className="reference-label">ESSENTIAL EIGHT platform FOR AUSTRALIAN MSPS</h6>
        <h1>
          No more hassle collecting evidence every renewal - it's all in one place, updated and tagged to the control.
        </h1>
        <h5>Request demo to see how it works</h5>
        <Btn as="button" type="button" variant="primary" onClick={() => navigate('request')}>
          Request demo
        </Btn>
      </section>

      <section className="reference-section benefits-section">
        <h2>What this means:</h2>
        <ul>
          <li className="benefits-section-check">
            <img src={checkLogo} alt="Check in shield icon" />
            <p>You don’t scramble - evidence is available ahead of time</p>
          </li>
          <li className="benefits-section-check">
            <img src={checkLogo} alt="Check in shield icon" />
            <p>You’re notified when evidence is about to or has expired</p>
          </li>
          <li className="benefits-section-check">
            <img src={checkLogo} alt="Check in shield icon" />
             <p>You can now deliver compliance as a recurring service</p>
          </li>
        </ul>
      </section>*

      <section className="reference-section reference-list-section">
        <h2>But logging into 4-5 places to fetch evidence is not the problem. <br /><br />The problem is that:</h2>
        <ol>
          <li>
            <p>Renewal for the 10th client takes exactly as long as the 1st. The man-hours go up. The revenue doesn't.</p>
          </li>
          <li>
            <p>The broker requires an evidence trail, where a single snapshot can lead to higher premiums.</p>
          </li>
          <li><p>Every year the build is done afresh, and previous efforts don't compound.</p></li>
        </ol>
      </section>

      <section className="reference-section reference-list-section reference-change">
        <div className="reference-change-content">
          <h2>How Pathwise Systems changes it all:</h2>
          <div className="reference-change-copy">
            <p>You produce evidence that shows:</p>
          </div>
          <div className="reference-change-details">
            <ul>
              <li className="benefits-section-check">
                <img src={checkLogo} alt="check mark in a shield icon" />
                <p>When it was uploaded</p>
              </li>
              <li className="benefits-section-check">
                <img src={checkLogo} alt="check mark in a shield icon" />
                <p>Who approved it</p>
              </li>
              <li className="benefits-section-check">
                <img src={checkLogo} alt="check mark in a shield icon" />
                <p>What existed before it (history)</p>
              </li>
              <li className="benefits-section-check">
                <img src={checkLogo} alt="check mark in a shield icon" />
                <p>How it changed over time (audit trail)</p>
              </li>
            </ul>
            <div className="reference-change-image">
              <img src={metControlsImg} alt="Patch applications control with approved evidence and upload details" />
            </div>
          </div>
          <Btn as="button" type="button" variant="primary" onClick={() => navigate('request')}>
            Request demo
          </Btn>
        </div>
      </section>

      <section id="how-it-works" className="reference-proof" aria-label="A preview of Pathwise">
        <div className="reference-proof-copy">
          <h2>You are able to track the human process, <br />not just the technical evidence</h2>
        </div>
        <div className="reference-change-steps" aria-label="Evidence records and history">
          <div className="reference-steps">
            <span className="reference-step-number">1</span>
            <h4>Audit trail ready for the auditor.</h4>
            <div className="reference-change-tracking">
              <img src={evidenceHistoryImg} alt="Evidence history showing upload and approval events" />
            </div>
          </div>
          <div className="reference-steps">
            <span className="reference-step-number">2</span>
            <h4>You see what has expired, <br /> as well as what is about to.</h4>
            <div className="reference-change-tracking">
              <img src={almostExpiringImg} alt="Almost expiring evidence items" />
            </div>
          </div>
          <div className="reference-steps">
            <span className="reference-step-number">3</span>
            <h4>You see what is met and what's not.</h4>
            <div className="reference-change-tracking">
              <img src={metUnmetImg} alt="Met and unmet evidence items" />
            </div>
          </div>
        </div>
      </section>

      <section className="reference-section reference-quote">
        <h2>Because this should not be you:</h2>
        <blockquote>
          <h3>“Last renewal we had a carrier come back three days before the deadline asking for backup
          retention proof and we were the ones digging through two platforms at 9pm to piece it together.”
          </h3>
        </blockquote>
        <Btn as="button" type="button" variant="primary" onClick={() => navigate('request')}>
          Request demo
        </Btn>
      </section>

      {/*<section className="reference-section reference-final-cta">
        <h2>Be the MSP who doesn't scramble at renewal</h2>
        <Btn as="button" type="button" variant="primary" onClick={() => navigate('request')}>
          Request demo
        </Btn>
      </section>*/}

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
