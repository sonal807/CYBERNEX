import { useState } from 'react';
import {
  Link as LinkIcon,
  ShieldCheck,
  ShieldAlert,
  Search,
  RotateCcw,
  ExternalLink,
  AlertCircle,
} from 'lucide-react';

import { scanService } from '../services/scanService';
import { getErrorMessage } from '../services/api';

import {
  PageLoader,
  ErrorMessage,
  StatusBadge,
} from '../components/common/UI.jsx';

export default function URLScanner() {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const validateURL = (value) => {
    try {
      const parsed = new URL(value);

      if (!['http:', 'https:'].includes(parsed.protocol)) {
        return false;
      }

      return true;
    } catch {
      return false;
    }
  };

  const handleScan = async (event) => {
    event.preventDefault();

    setError('');
    setResult(null);

    const cleanURL = url.trim();

    if (!cleanURL) {
      setError('Please enter a URL to scan.');
      return;
    }

    if (!validateURL(cleanURL)) {
      setError('Please enter a valid HTTP or HTTPS URL.');
      return;
    }

    setLoading(true);

    try {
      const response = await scanService.scanUrl(cleanURL);

      setResult(response);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setUrl('');
    setResult(null);
    setError('');
  };

  const isPhishing =
    String(result?.prediction || '').toLowerCase().includes('phishing') ||
    String(result?.prediction || '').toLowerCase().includes('malicious');

  const confidence =
    result?.confidence != null
      ? `${Number(result.confidence).toFixed(2)}%`
      : '—';

  if (loading) {
    return <PageLoader message="Analyzing URL for potential threats..." />;
  }

  return (
    <div className="scanner-page">

      {/* Page Header */}
      <div className="page-welcome">
        <div>
          <span className="eyebrow">THREAT ANALYSIS</span>
          <h2>URL Threat Scanner</h2>
          <p>
            Analyze website links using the CYBERNEX machine learning model.
          </p>
        </div>
      </div>

      {/* Scanner Panel */}
      <section className="panel scanner-panel">
        <div className="scanner-intro">
          <div className="scanner-main-icon">
            <LinkIcon size={28} />
          </div>

          <h3>Scan a Website URL</h3>

          <p>
            Enter a website address to identify potential phishing
            and malicious links.
          </p>
        </div>

        <form onSubmit={handleScan} className="scanner-form">
          <label htmlFor="url-input">Website URL</label>

          <div className="scanner-input-wrapper">
            <LinkIcon size={19} />

            <input
              id="url-input"
              type="url"
              placeholder="https://example.com"
              value={url}
              onChange={(event) => setUrl(event.target.value)}
              disabled={loading}
              required
            />

            {url && (
              <button
                type="button"
                className="scanner-clear-button"
                onClick={() => setUrl('')}
                aria-label="Clear URL"
              >
                ×
              </button>
            )}
          </div>

          <p className="input-helper">
            Enter the complete URL including https://
          </p>

          {error && (
            <ErrorMessage message={error} />
          )}

          <button
            type="submit"
            className="btn btn-primary scanner-submit"
            disabled={loading || !url.trim()}
          >
            <Search size={18} />
            Analyze URL
          </button>
        </form>

        <div className="scanner-security-note">
          <ShieldCheck size={17} />
          <span>
            Your URL will be analyzed by the CYBERNEX detection model.
          </span>
        </div>
      </section>

      {/* Scan Result */}
      {result && (
        <section className="panel scan-result-panel">
          <div className="panel-heading">
            <div>
              <span className="eyebrow">ANALYSIS RESULT</span>
              <h3>URL Scan Report</h3>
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
                  'URL analysis completed successfully.'}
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
            <span>Scanned URL</span>

            <p>
              <ExternalLink size={15} />
              {url}
            </p>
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
            Scan Another URL
          </button>
        </section>
      )}

      {/* Information */}
      {!result && (
        <div className="scanner-info-grid">
          <div className="scanner-info-card">
            <ShieldCheck size={22} />
            <h4>Legitimate Detection</h4>
            <p>
              Identify URLs classified as legitimate by the detection model.
            </p>
          </div>

          <div className="scanner-info-card">
            <AlertCircle size={22} />
            <h4>Phishing Detection</h4>
            <p>
              Identify suspicious URLs that may pose security risks.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}