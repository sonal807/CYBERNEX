import { useState } from 'react';
import {
  Mail,
  ShieldCheck,
  ShieldAlert,
  Search,
  RotateCcw,
  AlertCircle,
  FileText,
} from 'lucide-react';

import { scanService } from '../services/scanService';
import { getErrorMessage } from '../services/api';

import {
  PageLoader,
  ErrorMessage,
  StatusBadge,
} from '../components/common/UI.jsx';

export default function EmailAnalyzer() {
  const [form, setForm] = useState({
    subject: '',
    body: '',
  });

  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
  };

  const handleScan = async (event) => {
    event.preventDefault();

    setError('');
    setResult(null);

    if (!form.subject.trim() && !form.body.trim()) {
      setError('Please enter an email subject or email body.');
      return;
    }

    if (!form.body.trim()) {
      setError('Please enter the email body for analysis.');
      return;
    }

    setLoading(true);

    try {
      const response = await scanService.scanEmail(
        form.subject.trim(),
        form.body.trim()
      );

      setResult(response);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setForm({
      subject: '',
      body: '',
    });

    setResult(null);
    setError('');
  };

  const prediction = String(
    result?.prediction || ''
  ).toLowerCase();

  const isPhishing =
    prediction.includes('phishing') ||
    prediction.includes('malicious');

  const confidence =
    result?.confidence != null
      ? `${Number(result.confidence).toFixed(2)}%`
      : '—';

  if (loading) {
    return (
      <PageLoader message="Analyzing email for potential threats..." />
    );
  }

  return (
    <div className="scanner-page">
      <div className="page-welcome">
        <div>
          <span className="eyebrow">THREAT ANALYSIS</span>
          <h2>Email Security Analyzer</h2>
          <p>
            Analyze suspicious email content using the CYBERNEX
            machine learning model.
          </p>
        </div>
      </div>

      <section className="panel scanner-panel">
        <div className="scanner-intro">
          <div className="scanner-main-icon">
            <Mail size={28} />
          </div>

          <h3>Analyze an Email</h3>

          <p>
            Enter the email subject and message body to check
            for potential phishing or spam indicators.
          </p>
        </div>

        <form
          className="scanner-form"
          onSubmit={handleScan}
        >
          <div className="form-field">
            <label htmlFor="email-subject">
              Email Subject
            </label>

            <div className="scanner-input-wrapper">
              <FileText size={19} />

              <input
                id="email-subject"
                name="subject"
                type="text"
                placeholder="Enter email subject"
                value={form.subject}
                onChange={handleChange}
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="email-body">
              Email Body
            </label>

            <textarea
              id="email-body"
              name="body"
              className="scanner-textarea"
              placeholder="Paste the complete email message here..."
              value={form.body}
              onChange={handleChange}
              rows={9}
              disabled={loading}
              required
            />

            <p className="input-helper">
              Include the complete email text for better analysis.
            </p>
          </div>

          {error && (
            <ErrorMessage message={error} />
          )}

          <button
            type="submit"
            className="btn btn-primary scanner-submit"
            disabled={loading || !form.body.trim()}
          >
            <Search size={18} />
            Analyze Email
          </button>
        </form>

        <div className="scanner-security-note">
          <ShieldCheck size={17} />
          <span>
            Email content is analyzed by the CYBERNEX detection model.
          </span>
        </div>
      </section>

      {result && (
        <section className="panel scan-result-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">ANALYSIS RESULT</span>
              <h3>Email Scan Report</h3>
            </div>

            <StatusBadge status={result.risk_level} />
          </div>

          <div
            className={`result-banner ${
              isPhishing ? 'result-danger' : 'result-safe'
            }`}
          >
            <div className="result-banner-icon">
              {isPhishing ? (
                <ShieldAlert size={30} />
              ) : (
                <ShieldCheck size={30} />
              )}
            </div>

            <div>
              <h3>
                {result.prediction || 'Unknown Result'}
              </h3>

              <p>
                {result.message ||
                  'Email analysis completed successfully.'}
              </p>
            </div>
          </div>

          <div className="result-metrics">
            <div className="result-metric">
              <span>Prediction</span>
              <strong>
                {result.prediction || '—'}
              </strong>
            </div>

            <div className="result-metric">
              <span>Risk Level</span>
              <strong>
                {result.risk_level || '—'}
              </strong>
            </div>

            <div className="result-metric">
              <span>Confidence</span>
              <strong>{confidence}</strong>
            </div>

            <div className="result-metric">
              <span>Scan ID</span>
              <strong>
                {result.scan_id ?? '—'}
              </strong>
            </div>
          </div>

          <div className="result-url">
            <span>Analyzed Subject</span>
            <p>{form.subject || 'No subject provided'}</p>
          </div>

          {result.details && (
            <div className="result-details">
              <h4>Additional Details</h4>

              <pre>
                {typeof result.details === 'string'
                  ? result.details
                  : JSON.stringify(result.details, null, 2)}
              </pre>
            </div>
          )}

          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleReset}
          >
            <RotateCcw size={17} />
            Analyze Another Email
          </button>
        </section>
      )}

      {!result && (
        <div className="scanner-info-grid">
          <div className="scanner-info-card">
            <ShieldCheck size={22} />
            <h4>Legitimate Email</h4>
            <p>
              Identify emails classified as legitimate by the detection model.
            </p>
          </div>

          <div className="scanner-info-card">
            <AlertCircle size={22} />
            <h4>Phishing Email</h4>
            <p>
              Identify suspicious email messages that may contain threats.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}