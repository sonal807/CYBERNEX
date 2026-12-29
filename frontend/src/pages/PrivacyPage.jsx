
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  ArrowLeft,
  LockKeyhole,
  UserRound,
} from 'lucide-react';
import './LegalPage.css';

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <header className="legal-header">
        <Link to="/" className="legal-brand">
          <ShieldCheck size={28} />
          <span>CYBERNEX</span>
        </Link>

        <Link to="/" className="legal-back-button">
          <ArrowLeft size={17} />
          Back to Home
        </Link>
      </header>

      <section className="legal-hero">
        <div className="legal-hero-icon">
          <LockKeyhole size={30} />
        </div>
        <span className="legal-eyebrow">LEGAL INFORMATION</span>
        <h1>Privacy Policy</h1>
        <p>
          Learn how information is handled when you use the
          CYBERNEX cybersecurity platform.
        </p>
      </section>

      <article className="legal-document">
        <p className="legal-intro">
          This Privacy Policy explains, at a general level, how
          CYBERNEX handles information when you use the platform.
          Please read it carefully before submitting information
          for analysis.
        </p>

        <section>
          <h2>1. Account Information</h2>
          <p>
            When you create an account, the platform may process
            information such as your name and email address to support
            registration, authentication and account-related services.
          </p>
        </section>

        <section>
          <h2>2. Submitted Scan Information</h2>
          <p>
            When you use URL Threat Detection or Email Security Analysis,
            the URL or email content you submit is processed to generate
            an analysis result. Scan records may also be stored in your
            scan history so that you can review previous activity.
          </p>
        </section>

        <section>
          <h2>3. How Information Is Used</h2>
          <p>
            Information is used to operate the platform, authenticate
            users, process submitted scans, display results and provide
            relevant dashboard and history features.
          </p>
        </section>

        <section>
          <h2>4. Protecting Your Information</h2>
          <p>
            You should avoid submitting passwords, payment details,
            private messages, confidential business information or
            other sensitive personal data. Only submit information
            that is necessary and that you are authorized to analyze.
          </p>
        </section>

        <section>
          <h2>5. Data Storage and Retention</h2>
          <p>
            Account and scan information may be stored as part of
            the platform's operation. The exact storage, retention
            and deletion practices depend on the project's deployed
            infrastructure and configuration.
          </p>
        </section>

        <section>
          <h2>6. Third-Party Services</h2>
          <p>
            The platform may rely on external infrastructure or
            service providers for hosting, database or authentication
            functionality. Information handling may therefore also
            depend on the applicable services and their policies.
          </p>
        </section>

        <section>
          <h2>7. Your Responsibility</h2>
          <p>
            Please ensure that you have permission to submit any URL
            or email content for analysis. Avoid sharing information
            that you do not want processed by the platform.
          </p>
        </section>

        <section>
          <h2>8. Policy Updates</h2>
          <p>
            This policy may be revised when platform features,
            infrastructure or data-handling practices change.
            Please review this section periodically for updates.
          </p>
        </section>

        <div className="legal-notice">
          <UserRound size={19} />
          <p>
            Your privacy matters. Avoid submitting passwords,
            confidential documents or sensitive personal information
            through CYBERNEX scan forms.
          </p>
        </div>
      </article>

      <footer className="legal-footer">
        <div className="legal-footer-links">
          <Link to="/terms">Terms & Conditions</Link>
          <Link to="/">Home</Link>
        </div>

        <p>© {new Date().getFullYear()} CYBERNEX. All rights reserved.</p>
      </footer>
    </main>
  );
}
