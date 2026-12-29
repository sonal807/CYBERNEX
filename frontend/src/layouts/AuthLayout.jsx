
import { Link, Outlet } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function AuthLayout() {
  return (
    <main className="auth-layout">
      <section className="auth-brand-panel">
        <Link to="/" className="auth-brand">
          <img
            src="/logo.svg"
            alt="CYBERNEX"
            className="auth-brand-logo"
          />
        </Link>

        <div className="auth-brand-content">
          <span className="eyebrow">AI-POWERED CYBERSECURITY</span>

          <h1>
            Stay ahead of
            <br />
            <span>cyber threats.</span>
          </h1>

          <p>
            Intelligent threat detection for suspicious URLs and
            emails. Analyze risks and protect your digital world
            with CYBERNEX.
          </p>

          <div className="auth-feature-list">
            <div className="auth-feature">
              <span className="auth-feature-icon">01</span>
              <div>
                <strong>URL Threat Detection</strong>
                <small>Identify suspicious and phishing links.</small>
              </div>
            </div>

            <div className="auth-feature">
              <span className="auth-feature-icon">02</span>
              <div>
                <strong>Email Security Analysis</strong>
                <small>Analyze email content for potential threats.</small>
              </div>
            </div>

            <div className="auth-feature">
              <span className="auth-feature-icon">03</span>
              <div>
                <strong>AI-Powered Insights</strong>
                <small>Understand scan results and risk levels.</small>
              </div>
            </div>
          </div>
        </div>

        <p className="auth-brand-footer">
          © {new Date().getFullYear()} CYBERNEX. All rights reserved.
        </p>
      </section>

      <section className="auth-form-panel">
        <Link
          to="/"
          className="auth-home-link"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            alignSelf: 'flex-end',
            color: '#94a3b8',
            textDecoration: 'none',
            fontSize: '13px',
            fontWeight: 600,
            marginBottom: '20px',
            transition: 'color 0.2s ease',
          }}
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        <div className="auth-form-container">
          <Outlet />
        </div>
      </section>
    </main>
  );
}
