
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  Link as LinkIcon,
  Mail,
  BrainCircuit,
  ChartNoAxesCombined,
  ScanSearch,
  LockKeyhole,
  Zap,
  CheckCircle2,
} from 'lucide-react';

import './LandingPage.css';

const features = [
  {
    icon: LinkIcon,
    title: 'URL Threat Detection',
    description:
      'Analyze suspicious URLs and identify potentially harmful or phishing links using machine learning.',
    tag: 'URL SECURITY',
  },
  {
    icon: Mail,
    title: 'Email Security Analysis',
    description:
      'Examine email content to identify phishing attempts, spam patterns and suspicious messages.',
    tag: 'EMAIL SECURITY',
  },
  {
    icon: BrainCircuit,
    title: 'AI-Powered Detection',
    description:
      'Use trained machine learning models to classify threats and provide meaningful prediction results.',
    tag: 'MACHINE LEARNING',
  },
  {
    icon: ChartNoAxesCombined,
    title: 'Security Insights & Reports',
    description:
      'Review scan history, understand risk levels and access your security reports in one place.',
    tag: 'ANALYTICS',
  },
];

const steps = [
  {
    number: '01',
    title: 'Create Your Account',
    description:
      'Register or sign in to access your personal CYBERNEX security workspace.',
  },
  {
    number: '02',
    title: 'Submit for Analysis',
    description:
      'Enter a suspicious URL or provide email content that you want to analyze.',
  },
  {
    number: '03',
    title: 'AI Model Analysis',
    description:
      'Our trained detection models process the submitted information and classify potential threats.',
  },
  {
    number: '04',
    title: 'View Your Results',
    description:
      'Review the prediction, confidence score and risk level through your dashboard.',
  },
];

const benefits = [
  'Dedicated URL and email threat analysis',
  'Machine learning-based detection',
  'Clear prediction and risk-level results',
  'Centralized scan history and reports',
  'Secure user authentication',
  'Easy-to-use security dashboard',
];

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className="landing-page">
      {/* Navigation */}
      <header className="landing-header">
        <div className="landing-nav landing-container">
          <Link to="/" className="landing-brand" onClick={closeMenu}>
            <span className="landing-brand-icon">
              <ShieldCheck size={29} />
            </span>
            <span>CYBERNEX</span>
          </Link>

          <button
            type="button"
            className="landing-menu-toggle"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>

          <nav className={`landing-nav-links ${menuOpen ? 'open' : ''}`}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#about" onClick={closeMenu}>About</a>
            <a href="#features" onClick={closeMenu}>Features</a>
            <a href="#how-it-works" onClick={closeMenu}>How It Works</a>

            <div className="landing-nav-actions">
              <Link
                to="/login"
                className="landing-login-link"
                onClick={closeMenu}
              >
                Login
              </Link>

              <Link
                to="/register"
                className="landing-button landing-button-primary landing-nav-cta"
                onClick={closeMenu}
              >
                Get Started <ArrowUpRight size={17} />
              </Link>
            </div>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="landing-hero" id="home">
        <div className="landing-container landing-hero-grid">
          <div className="landing-hero-content">
            <div className="landing-eyebrow">
              <span className="landing-live-dot" />
              AI-POWERED CYBERSECURITY PLATFORM
            </div>

            <h1>
              Stay Ahead of
              <span> Cyber Threats.</span>
            </h1>

            <p className="landing-hero-description">
              Protect your digital world with intelligent threat detection.
              Analyze suspicious URLs and emails with machine learning-powered
              security solutions.
            </p>

            <div className="landing-hero-actions">
              <Link
                to="/register"
                className="landing-button landing-button-primary"
              >
                Get Started <ArrowRight size={18} />
              </Link>

              <a
                href="#features"
                className="landing-button landing-button-outline"
              >
                Explore Features
              </a>
            </div>

            <div className="landing-hero-note">
              <ShieldCheck size={17} />
              Intelligent analysis. Clear results. Better awareness.
            </div>
          </div>

          <div className="landing-hero-visual">
            <div className="landing-glow landing-glow-one" />
            <div className="landing-glow landing-glow-two" />

            <div className="landing-security-card">
              <div className="landing-security-card-top">
                <div>
                  <span className="landing-small-label">CYBERNEX SECURITY</span>
                  <h3>Threat Protection</h3>
                </div>
                <span className="landing-status-dot" />
              </div>

              <div className="landing-shield-visual">
                <div className="landing-shield-ring">
                  <ShieldCheck size={86} strokeWidth={1.5} />
                </div>
                <span>AI SECURITY</span>
                <strong>Stay Protected</strong>
              </div>

              <div className="landing-security-items">
                <div>
                  <span className="landing-security-item-icon">
                    <LinkIcon size={17} />
                  </span>
                  <span>URL Threat Detection</span>
                  <CheckCircle2 size={17} />
                </div>

                <div>
                  <span className="landing-security-item-icon">
                    <Mail size={17} />
                  </span>
                  <span>Email Security Analysis</span>
                  <CheckCircle2 size={17} />
                </div>

                <div>
                  <span className="landing-security-item-icon">
                    <BrainCircuit size={17} />
                  </span>
                  <span>ML-Based Predictions</span>
                  <CheckCircle2 size={17} />
                </div>
              </div>

              <div className="landing-security-card-footer">
                <span><LockKeyhole size={14} /> Security-focused analysis</span>
                <span>CYBERNEX</span>
              </div>
            </div>

            <div className="landing-floating-card landing-floating-top">
              <span className="landing-floating-icon">
                <Zap size={18} />
              </span>
              <div>
                <strong>AI Powered</strong>
                <span>Intelligent Detection</span>
              </div>
            </div>

            <div className="landing-floating-card landing-floating-bottom">
              <span className="landing-floating-icon">
                <ShieldCheck size={18} />
              </span>
              <div>
                <strong>Threat Awareness</strong>
                <span>Understand Your Risks</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="landing-section landing-about" id="about">
        <div className="landing-container landing-about-grid">
          <div>
            <span className="landing-section-label">ABOUT CYBERNEX</span>
            <h2>
              Making the digital world
              <span> more security-aware.</span>
            </h2>
          </div>

          <div className="landing-about-copy">
            <p>
              CYBERNEX is an AI-powered cybersecurity platform designed to
              identify suspicious URLs and potentially harmful email content.
              It uses machine learning models to analyze submitted information
              and provide understandable security predictions.
            </p>
            <p>
              Our goal is to make basic cyber threat analysis more accessible
              through a simple, organized and user-friendly platform.
            </p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="landing-section landing-features" id="features">
        <div className="landing-container">
          <div className="landing-section-heading">
            <span className="landing-section-label">OUR CAPABILITIES</span>
            <h2>
              Smart tools for
              <span> smarter security.</span>
            </h2>
            <p>
              Explore the core capabilities of the CYBERNEX threat detection
              platform.
            </p>
          </div>

          <div className="landing-feature-grid">
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article className="landing-feature-card" key={feature.title}>
                  <div className="landing-feature-top">
                    <span className="landing-feature-icon">
                      <Icon size={25} />
                    </span>
                    <span className="landing-feature-tag">
                      {feature.tag}
                    </span>
                  </div>

                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>

                  <a href="#how-it-works" className="landing-feature-link">
                    Learn how it works <ArrowUpRight size={16} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        className="landing-section landing-process"
        id="how-it-works"
      >
        <div className="landing-container">
          <div className="landing-section-heading">
            <span className="landing-section-label">SIMPLE WORKFLOW</span>
            <h2>
              How <span>CYBERNEX works.</span>
            </h2>
            <p>
              Get started with a straightforward security analysis workflow.
            </p>
          </div>

          <div className="landing-process-grid">
            {steps.map((step) => (
              <article className="landing-process-card" key={step.number}>
                <span className="landing-step-number">{step.number}</span>
                <div className="landing-step-line" />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Why CYBERNEX */}
      <section className="landing-section landing-why">
        <div className="landing-container landing-why-grid">
          <div className="landing-why-content">
            <span className="landing-section-label">WHY CYBERNEX</span>
            <h2>
              Security insights,
              <span> all in one place.</span>
            </h2>
            <p>
              A centralized workspace to analyze suspicious digital content,
              review scan activity and understand model predictions.
            </p>

            <Link
              to="/register"
              className="landing-button landing-button-primary"
            >
              Start Your Journey <ArrowRight size={18} />
            </Link>
          </div>

          <div className="landing-benefits-list">
            {benefits.map((benefit) => (
              <div key={benefit}>
                <CheckCircle2 size={19} />
                <span>{benefit}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="landing-cta-section">
        <div className="landing-container">
          <div className="landing-cta-card">
            <div className="landing-cta-icon">
              <ScanSearch size={32} />
            </div>

            <span className="landing-section-label">TAKE THE FIRST STEP</span>
            <h2>
              Be more aware.
              <span> Stay more secure.</span>
            </h2>
            <p>
              Create your CYBERNEX account and explore intelligent cyber
              threat detection.
            </p>

            <Link
              to="/register"
              className="landing-button landing-button-primary"
            >
              Create Your Account <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="landing-container">
          <div className="landing-footer-main">
            <div className="landing-footer-brand">
              <Link to="/" className="landing-brand">
                <span className="landing-brand-icon">
                  <ShieldCheck size={28} />
                </span>
                <span>CYBERNEX</span>
              </Link>

              <p>
                AI-powered cybersecurity for suspicious URL and email
                threat detection.
              </p>
            </div>

            <div className="landing-footer-column">
              <h3>Platform</h3>
              <a href="#about">About Us</a>
              <a href="#features">Features</a>
              <a href="#how-it-works">How It Works</a>
              <Link to="/login">Login</Link>
              <Link to="/register">Create Account</Link>
            </div>

            <div className="landing-footer-column">
              <h3>Legal</h3>
              <Link to="/terms">Terms & Conditions</Link>
              <Link to="/privacy">Privacy Policy</Link>
            </div>

            <div className="landing-footer-column">
              <h3>Connect</h3>
              <a href="#home">
                Back to Top <ArrowUpRight size={14} />
              </a>
              <span className="landing-footer-connect-text">
                Stay aware. Stay secure.
              </span>
            </div>
          </div>

          <div className="landing-footer-bottom">
            <span>© 2026 CYBERNEX. All rights reserved.</span>
            <span>Built for a safer digital world.</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
