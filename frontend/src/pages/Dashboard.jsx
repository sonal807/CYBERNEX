
import { useEffect, useState } from 'react';
import {
  Activity,
  ShieldAlert,
  ShieldCheck,
  ScanSearch,
  ArrowUpRight,
  Clock,
  Link as LinkIcon,
  Mail,
  AlertTriangle,
} from 'lucide-react';

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import { Link } from 'react-router-dom';

import { dashboardService } from '../services/dashboardService';
import { getErrorMessage } from '../services/api';
import useAuth from '../hooks/useAuth';

import {
  StatCard,
  StatusBadge,
  PageLoader,
  ErrorMessage,
  EmptyState,
} from '../components/common/UI.jsx';

const DEFAULT_PREFERENCES = {
  theme: 'dark',
  sidebar: 'expanded',
  density: 'comfortable',
  chartAnimations: true,
  defaultScanFilter: '',
  timeFormat: '12',
};

function loadPreferences(userId) {
  if (!userId) return DEFAULT_PREFERENCES;

  try {
    const stored = localStorage.getItem(
      `cybernex_preferences_${userId}`
    );

    if (!stored) return DEFAULT_PREFERENCES;

    return {
      ...DEFAULT_PREFERENCES,
      ...JSON.parse(stored),
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

function formatDate(date) {
  if (!date) return '—';

  return new Date(date).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
  });
}

function formatDateTime(date, timeFormat) {
  if (!date) return '—';

  return new Date(date).toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hour12: timeFormat === '12',
  });
}

export default function Dashboard() {
  const { user } = useAuth();

  const [stats, setStats] = useState(null);
  const [recentScans, setRecentScans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [preferences, setPreferences] = useState(
    () => loadPreferences(user?.id)
  );

  // Listen for preference changes made from Settings.
  useEffect(() => {
    const handlePreferencesUpdate = (event) => {
      if (event.detail) {
        setPreferences({
          ...DEFAULT_PREFERENCES,
          ...event.detail,
        });
      }
    };

    window.addEventListener(
      'cybernex:preferences-updated',
      handlePreferencesUpdate
    );

    return () => {
      window.removeEventListener(
        'cybernex:preferences-updated',
        handlePreferencesUpdate
      );
    };
  }, []);

  // Refresh dashboard data.
  const loadDashboard = async () => {
    setLoading(true);
    setError('');

    try {
      const [statsData, scansData] = await Promise.all([
        dashboardService.getStats(),
        dashboardService.getRecentScans(8),
      ]);

      setStats(statsData);
      setRecentScans(
        Array.isArray(scansData) ? scansData : []
      );
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  // Initial dashboard loading.
  useEffect(() => {
    let active = true;

    const fetchDashboard = async () => {
      try {
        const [statsData, scansData] = await Promise.all([
          dashboardService.getStats(),
          dashboardService.getRecentScans(8),
        ]);

        if (!active) return;

        setStats(statsData);
        setRecentScans(
          Array.isArray(scansData) ? scansData : []
        );
      } catch (err) {
        if (active) {
          setError(getErrorMessage(err));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchDashboard();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <PageLoader message="Loading security dashboard..." />
    );
  }

  const isLightTheme = preferences.theme === 'light';

  const chartGridColor = isLightTheme ? '#D6D3C8' : '#263A52';
  const chartAxisColor = isLightTheme ? '#77746B' : '#8294AA';
  const chartTooltipBackground = isLightTheme ? '#FFFDF5' : '#12243A';
  const chartTooltipBorder = isLightTheme ? '#D6D3C8' : '#263A52';
  const chartTooltipText = isLightTheme ? '#292D36' : '#F1F5F9';

  const chartData = [...recentScans]
    .reverse()
    .map((scan) => ({
      date: formatDate(scan.created_at),
      confidence: Number(scan.confidence || 0),
    }));

  const totalScans = stats?.total_scans ?? 0;
  const phishingDetected = stats?.phishing_detected ?? 0;
  const suspiciousScans = stats?.suspicious_scans ?? 0;
  const legitimateScans = stats?.legitimate_scans ?? 0;
  const highRiskScans = stats?.high_risk_scans ?? 0;

  return (
    <div className="dashboard-page">

      {/* Welcome Section */}
      <div className="page-welcome">
        <div>
          <span className="eyebrow">SECURITY OVERVIEW</span>
          <h2>Threat Monitoring Dashboard</h2>
          <p>
            Monitor your scans and security activity in one place.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={loadDashboard}
          disabled={loading}
        >
          <Activity size={17} />
          Refresh Data
        </button>
      </div>

      {error && (
        <ErrorMessage
          message={error}
          onRetry={loadDashboard}
        />
      )}

      {/* Statistics */}
      <div className="stats-grid">
        <StatCard
          title="Total Scans"
          value={totalScans.toLocaleString('en-IN')}
          subtitle="All completed scans"
          icon={ScanSearch}
          color="blue"
        />

        <StatCard
          title="Phishing Detected"
          value={phishingDetected.toLocaleString('en-IN')}
          subtitle="Potential threats identified"
          icon={ShieldAlert}
          color="red"
        />

        <StatCard
          title="Suspicious Detected"
          value={suspiciousScans.toLocaleString('en-IN')}
          subtitle="Suspicious activity identified"
          icon={AlertTriangle}
          color="orange"
        />

        <StatCard
          title="Legitimate Scans"
          value={legitimateScans.toLocaleString('en-IN')}
          subtitle="Safe results identified"
          icon={ShieldCheck}
          color="green"
        />

        <StatCard
          title="High Risk Scans"
          value={highRiskScans.toLocaleString('en-IN')}
          subtitle="High risk detections"
          icon={Activity}
          color="orange"
        />
      </div>

      {/* Chart and Quick Actions */}
      <div className="dashboard-grid">

        <section className="panel chart-panel">
          <div className="panel-heading">
            <div>
              <h3>Recent Scan Confidence</h3>
              <p>
                Confidence scores from your latest scans
              </p>
            </div>

            <span className="panel-icon">
              <Activity size={19} />
            </span>
          </div>

          {chartData.length > 0 ? (
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient
                      id="confidenceGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#38BDF8"
                        stopOpacity={0.35}
                      />

                      <stop
                        offset="100%"
                        stopColor="#38BDF8"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke={chartGridColor}
                    vertical={false}
                  />

                  <XAxis
                    dataKey="date"
                    stroke={chartAxisColor}
                    tickLine={false}
                    axisLine={false}
                  />

                  <YAxis
                    domain={[0, 100]}
                    stroke={chartAxisColor}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={(value) => `${value}%`}
                  />

                  <Tooltip
                    contentStyle={{
                      background: chartTooltipBackground,
                      border: `1px solid ${chartTooltipBorder}`,
                      borderRadius: '10px',
                      color: chartTooltipText,
                    }}
                    labelStyle={{
                      color: chartTooltipText,
                    }}
                    formatter={(value) => [
                      `${value}%`,
                      'Confidence',
                    ]}
                  />

                  <Area
                    type="monotone"
                    dataKey="confidence"
                    stroke="#38BDF8"
                    strokeWidth={2}
                    fill="url(#confidenceGradient)"
                    isAnimationActive={preferences.chartAnimations}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <EmptyState
              title="No scan data yet"
              description="Complete your first scan to see confidence scores here."
            />
          )}
        </section>

        {/* Quick Actions */}
        <section className="panel quick-actions-panel">
          <div className="panel-heading">
            <div>
              <h3>Quick Actions</h3>
              <p>Start a new security analysis</p>
            </div>
          </div>

          <Link
            to="/url-scanner"
            className="quick-action"
          >
            <span className="quick-action-icon blue">
              <LinkIcon size={20} />
            </span>

            <span>
              <strong>Scan a URL</strong>
              <small>
                Check a link for phishing threats
              </small>
            </span>

            <ArrowUpRight size={18} />
          </Link>

          <Link
            to="/email-analyzer"
            className="quick-action"
          >
            <span className="quick-action-icon cyan">
              <Mail size={20} />
            </span>

            <span>
              <strong>Analyze an Email</strong>
              <small>
                Detect suspicious email content
              </small>
            </span>

            <ArrowUpRight size={18} />
          </Link>

          <Link
            to="/scan-history"
            className="quick-action"
          >
            <span className="quick-action-icon purple">
              <Clock size={20} />
            </span>

            <span>
              <strong>View Scan History</strong>
              <small>
                Review your previous scan results
              </small>
            </span>

            <ArrowUpRight size={18} />
          </Link>
        </section>
      </div>

      {/* Recent Scans */}
      <section className="panel recent-scans-panel">
        <div className="panel-heading">
          <div>
            <h3>Recent Scans</h3>
            <p>
              Your latest security analysis activity
            </p>
          </div>

          <Link
            to="/scan-history"
            className="text-link"
          >
            View All <ArrowUpRight size={16} />
          </Link>
        </div>

        {recentScans.length > 0 ? (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Scan Type</th>
                  <th>Input</th>
                  <th>Prediction</th>
                  <th>Risk Level</th>
                  <th>Confidence</th>
                  <th>Date</th>
                </tr>
              </thead>

              <tbody>
                {recentScans.slice(0, 8).map((scan) => (
                  <tr key={scan.id}>
                    <td>
                      <span className="scan-type">
                        {scan.scan_type === 'url' ? (
                          <LinkIcon size={15} />
                        ) : (
                          <Mail size={15} />
                        )}

                        {scan.scan_type}
                      </span>
                    </td>

                    <td className="scan-input-cell">
                      {scan.input_data || '—'}
                    </td>

                    <td>
                      <StatusBadge
                        status={scan.prediction}
                      />
                    </td>

                    <td>
                      <StatusBadge
                        status={scan.risk_level}
                      />
                    </td>

                    <td>
                      {scan.confidence != null
                        ? `${Number(scan.confidence).toFixed(2)}%`
                        : '—'}
                    </td>

                    <td>
                      {formatDateTime(
                        scan.created_at,
                        preferences.timeFormat
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <EmptyState
            title="No scans found"
            description="Your completed URL and email scans will appear here."
          />
        )}
      </section>
    </div>
  );
}
