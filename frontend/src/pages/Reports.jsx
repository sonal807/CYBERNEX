
import { useCallback, useEffect, useState } from 'react';
import {
  FileText,
  Download,
  RefreshCw,
  ShieldCheck,
  AlertTriangle,
  Activity,
  CalendarDays,
  FileDown,
} from 'lucide-react';

import { reportService } from '../services/reportService';
import { getErrorMessage } from '../services/api';

import {
  PageLoader,
  ErrorMessage,
  EmptyState,
} from '../components/common/UI.jsx';

function findValue(data, keys) {
  if (!data || typeof data !== 'object') return null;

  for (const key of keys) {
    if (data[key] !== undefined && data[key] !== null) {
      return data[key];
    }
  }

  return null;
}

function SummaryCard({ title, value, icon: Icon, color }) {
  return (
    <div className={`panel stat-card stat-${color}`}>
      <div className="stat-card-top">
        <span>{title}</span>
        <div className="stat-card-icon">
          <Icon size={20} />
        </div>
      </div>

      <strong className="stat-card-value">
        {Number(value ?? 0).toLocaleString('en-IN')}
      </strong>
    </div>
  );
}

export default function Reports() {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState('');
  const [downloadError, setDownloadError] = useState('');

  // Refresh report data
  const loadReport = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await reportService.getSummary();
      setSummary(response);
    } catch (err) {
      setSummary(null);
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial report loading
  useEffect(() => {
    let active = true;

    const fetchReport = async () => {
      try {
        const response = await reportService.getSummary();

        if (active) {
          setSummary(response);
          setError('');
        }
      } catch (err) {
        if (active) {
          setSummary(null);
          setError(getErrorMessage(err));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchReport();

    return () => {
      active = false;
    };
  }, []);

  // Backend returns scan statistics inside response.summary.
  // Keep support for top-level response as well.
  const reportSummary =
    summary?.summary && typeof summary.summary === 'object'
      ? summary.summary
      : summary;

  const totalScans = findValue(reportSummary, [
    'total_scans',
    'total',
  ]);

  const phishingDetected = findValue(reportSummary, [
    'phishing_detected',
    'phishing_scans',
  ]);

  const suspiciousScans = findValue(reportSummary, [
    'suspicious_scans',
    'suspicious_count',
  ]);

  const legitimateScans = findValue(reportSummary, [
    'legitimate_scans',
    'legitimate',
  ]);

  const highRiskScans = findValue(reportSummary, [
    'high_risk_scans',
    'high_risk',
  ]);

  const hasScans =
    totalScans !== null &&
    Number.isFinite(Number(totalScans)) &&
    Number(totalScans) > 0;

  const handleDownload = async () => {
    if (!hasScans || downloading) return;

    setDownloading(true);
    setDownloadError('');

    try {
      const blob = await reportService.downloadPdf();

      if (!(blob instanceof Blob) || blob.size === 0) {
        throw new Error('The backend returned an empty PDF report.');
      }

      if (blob.type && !blob.type.includes('pdf')) {
        throw new Error('The downloaded file is not a valid PDF report.');
      }

      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');

      link.href = url;
      link.download = `CYBERNEX-Report-${new Date()
        .toISOString()
        .slice(0, 10)}.pdf`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.setTimeout(() => {
        window.URL.revokeObjectURL(url);
      }, 1000);
    } catch (err) {
      setDownloadError(getErrorMessage(err));
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return <PageLoader message="Preparing security reports..." />;
  }

  return (
    <div className="reports-page">
      <div className="page-welcome">
        <div>
          <span className="eyebrow">SECURITY REPORTING</span>
          <h2>Reports & Analytics</h2>
          <p>
            Review your security activity and export your scan report.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={loadReport}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {error && <ErrorMessage message={error} />}

      {downloadError && (
        <ErrorMessage message={downloadError} />
      )}

      {hasScans ? (
        <>
          <section className="panel report-download-panel">
            <div className="report-download-content">
              <div className="report-download-icon">
                <FileText size={28} />
              </div>

              <div>
                <h3>CYBERNEX Security Report</h3>
                <p>
                  Download a PDF report containing your security scan activity.
                </p>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-primary"
              onClick={handleDownload}
              disabled={downloading}
            >
              <Download size={18} />
              {downloading ? 'Generating PDF...' : 'Download PDF'}
            </button>
          </section>

          <div className="stats-grid">
            <SummaryCard
              title="Total Scans"
              value={Number(totalScans)}
              icon={Activity}
              color="blue"
            />

            <SummaryCard
              title="Phishing Detected"
              value={Number(phishingDetected ?? 0)}
              icon={AlertTriangle}
              color="red"
            />

            <SummaryCard
              title="Suspicious Detected"
              value={Number(suspiciousScans ?? 0)}
              icon={AlertTriangle}
              color="orange"
            />

            <SummaryCard
              title="Legitimate Scans"
              value={Number(legitimateScans ?? 0)}
              icon={ShieldCheck}
              color="green"
            />

            <SummaryCard
              title="High Risk Scans"
              value={Number(highRiskScans ?? 0)}
              icon={Activity}
              color="orange"
            />
          </div>

          <section className="panel report-info-panel">
            <div className="panel-heading">
              <div>
                <h3>Report Information</h3>
                <p>Security report overview</p>
              </div>

              <CalendarDays size={20} />
            </div>

            <div className="report-info-row">
              <span>Report Name</span>
              <strong>CYBERNEX Security Report</strong>
            </div>

            <div className="report-info-row">
              <span>Total Recorded Scans</span>
              <strong>
                {Number(totalScans).toLocaleString('en-IN')}
              </strong>
            </div>

            <div className="report-info-row">
              <span>Report Format</span>
              <strong>
                <FileDown size={16} />
                PDF Document
              </strong>
            </div>
          </section>
        </>
      ) : (
        <section className="panel report-empty-panel">
          <EmptyState
            title="No Security Report Available"
            description={
              error
                ? 'Report data could not be loaded. Please try refreshing.'
                : 'No scan activity has been recorded yet. Perform your first URL or email scan to generate a security report.'
            }
            icon={FileText}
          />
        </section>
      )}
    </div>
  );
}
