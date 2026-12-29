
import { Link } from 'react-router-dom';
import { ShieldCheck, ArrowLeft, FileText, LockKeyhole } from 'lucide-react';
import './LegalPage.css';

export default function TermsPage() {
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
          <FileText size={30} />
        </div>
        <span className="legal-eyebrow">LEGAL INFORMATION</span>
        <h1>Terms & Conditions</h1>
        <p>
          Please read these terms carefully before using the CYBERNEX
          cybersecurity platform.
        </p>
      </section>

      <article className="legal-document">
        <p className="legal-intro">
          Welcome to CYBERNEX. By accessing or using this platform,
          you agree to use it responsibly and in accordance with
          these Terms & Conditions. If you do not agree with these
          terms, please discontinue using the platform.
        </p>

        <section>
          <h2>1. Purpose of the Platform</h2>
          <p>
            CYBERNEX is developed to provide machine learning-based
            analysis of suspicious URLs and email content. The platform
            is intended for informational, educational and cybersecurity
            awareness purposes. It is not a substitute for professional
            cybersecurity assessment, incident response or expert advice.
          </p>
        </section>

        <section>
          <h2>2. Accuracy of Analysis</h2>
          <p>
            CYBERNEX uses trained machine learning models to generate
            predictions and risk indicators. These results may not
            always be accurate. False positives and false negatives
            can occur, and a prediction must not be treated as a
            guarantee that a URL or email is safe or malicious.
          </p>
          <p>
            Always use your own judgment and additional security checks
            before opening links, downloading files or taking action
            based on an analysis result.
          </p>
        </section>

        <section>
          <h2>3. Responsible Use</h2>
          <p>
            You agree not to misuse the platform, attempt unauthorized
            access, interfere with its operation or use it for unlawful
            activities. You should only submit content that you are
            authorized to analyze.
          </p>
          <p>
            Do not submit passwords, login credentials, confidential
            business information or other sensitive data for analysis.
          </p>
        </section>

        <section>
          <h2>4. Accounts and Access</h2>
          <p>
            You are responsible for maintaining the confidentiality
            of your account credentials and for activity performed
            through your account. Please notify the platform
            administrator if you become aware of unauthorized access
            to your account.
          </p>
        </section>

        <section>
          <h2>5. Availability and Changes</h2>
          <p>
            Features and services may be updated, modified or temporarily
            unavailable as the project evolves. We do not guarantee
            uninterrupted availability or error-free operation of
            the platform.
          </p>
        </section>

        <section>
          <h2>6. Limitation of Reliance</h2>
          <p>
            CYBERNEX analysis results are provided for informational
            purposes. You are responsible for decisions made using
            these results. The platform should not be relied upon as
            the sole security measure for protecting systems, accounts
            or networks.
          </p>
        </section>

        <section>
          <h2>7. Changes to These Terms</h2>
          <p>
            These terms may be revised when platform features or
            services change. Continued use of the platform after
            updates means you should review and understand the
            revised terms.
          </p>
        </section>

        <div className="legal-notice">
          <LockKeyhole size={19} />
          <p>
            CYBERNEX is a project-level cybersecurity platform.
            Please use it responsibly and avoid submitting sensitive
            personal or confidential information.
          </p>
        </div>
      </article>

      <footer className="legal-footer">
        <div className="legal-footer-links">
          <Link to="/privacy">Privacy Policy</Link>
          <Link to="/">Home</Link>
        </div>

        <p>© {new Date().getFullYear()} CYBERNEX. All rights reserved.</p>
      </footer>
    </main>
  );
}
