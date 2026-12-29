
import { useCallback, useEffect, useState } from 'react';
import {
  History,
  Search,
  RefreshCw,
  Link as LinkIcon,
  Mail,
  ChevronLeft,
  ChevronRight,
  Eye,
  X,
  Filter,
  RotateCcw,
} from 'lucide-react';

import { scanService } from '../services/scanService';
import { getErrorMessage } from '../services/api';
import useAuth from '../hooks/useAuth';

import {
  PageLoader,
  ErrorMessage,
  EmptyState,
  StatusBadge,
} from '../components/common/UI.jsx';

const PAGE_SIZE = 10;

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

export default function ScanHistory() {
  const { user } = useAuth();

  const [preferences, setPreferences] = useState(
    () => loadPreferences(user?.id)
  );

  const [scans, setScans] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);

  const [scanType, setScanType] = useState(
    () => loadPreferences(user?.id).defaultScanFilter
  );

  const [prediction, setPrediction] = useState('');
  const [search, setSearch] = useState('');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedScan, setSelectedScan] = useState(null);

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

  // Refresh scan history manually.
  const loadHistory = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const params = {
        skip: page * PAGE_SIZE,
        limit: PAGE_SIZE,
      };

      if (scanType) params.scan_type = scanType;
      if (prediction) params.prediction = prediction;

      const response = await scanService.getHistory(params);

      setScans(
        Array.isArray(response.scans) ? response.scans : []
      );

      setTotal(response.total ?? 0);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [page, scanType, prediction]);

  // Initial loading and filter-based fetching.
  useEffect(() => {
    let active = true;

    const fetchHistory = async () => {
      setLoading(true);
      setError('');

      try {
        const params = {
          skip: page * PAGE_SIZE,
          limit: PAGE_SIZE,
        };

        if (scanType) params.scan_type = scanType;
        if (prediction) params.prediction = prediction;

        const response = await scanService.getHistory(params);

        if (!active) return;

        setScans(
          Array.isArray(response.scans) ? response.scans : []
        );

        setTotal(response.total ?? 0);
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

    fetchHistory();

    return () => {
      active = false;
    };
  }, [page, scanType, prediction]);

  const handleFilterChange = (setter, value) => {
    setter(value);
    setPage(0);
  };

  const handleClearFilters = () => {
    setSearch('');
    setScanType(preferences.defaultScanFilter);
    setPrediction('');
    setPage(0);
  };

  // Fetch individual scan details.
  const handleViewDetails = async (scanId) => {
    try {
      setError('');

      const scan = await scanService.getScanById(scanId);
      setSelectedScan(scan);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  // Search within the currently loaded page.
  const filteredScans = scans.filter((scan) => {
    const searchText = search.toLowerCase();

    return (
      !searchText ||
      String(scan.input_data || '').toLowerCase().includes(searchText) ||
      String(scan.prediction || '').toLowerCase().includes(searchText)
    );
  });

  const totalPages = Math.ceil(total / PAGE_SIZE);

  const hasActiveFilters = Boolean(
    search ||
    scanType !== preferences.defaultScanFilter ||
    prediction
  );

  const formatDate = (date) => {
    if (!date) return '—';

    return new Date(date).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: preferences.timeFormat === '12',
    });
  };

  if (loading && scans.length === 0) {
    return <PageLoader message="Loading scan history..." />;
  }

  return (
    <div className="history-page">
      {/* Page Header */}
      <div className="page-welcome history-page-header">
        <div>
          <span className="eyebrow">SECURITY ACTIVITY</span>
          <h2>Scan History</h2>
          <p>
            Review and inspect your previous security scans.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={loadHistory}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {error && <ErrorMessage message={error} />}

      {/* Search and Filters */}
      <section className="panel history-filter-panel">
        <div className="history-filter-heading">
          <div className="history-filter-title">
            <Filter size={19} />

            <div>
              <h3>Search & Filters</h3>
              <p>Find scans using search and filter options.</p>
            </div>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              className="history-clear-button"
              onClick={handleClearFilters}
            >
              <RotateCcw size={15} />
              Clear Filters
            </button>
          )}
        </div>

        <div className="history-filters">
          {/* Search */}
          <div className="history-search-field">
            <label htmlFor="history-search">
              Search Scans
            </label>

            <div className="history-search">
              <Search size={19} />

              <input
                id="history-search"
                type="search"
                placeholder="Search URLs, email content or predictions..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />

              {search && (
                <button
                  type="button"
                  className="history-search-clear"
                  onClick={() => setSearch('')}
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Scan Type */}
          <div className="history-filter-field">
            <label htmlFor="scan-type-filter">
              Scan Type
            </label>

            <select
              id="scan-type-filter"
              className="history-filter-select"
              value={scanType}
              onChange={(event) =>
                handleFilterChange(setScanType, event.target.value)
              }
            >
              <option value="">All Scan Types</option>
              <option value="url">URL Scans</option>
              <option value="email">Email Scans</option>
            </select>
          </div>

          {/* Prediction */}
          <div className="history-filter-field">
            <label htmlFor="prediction-filter">
              Prediction
            </label>

            <select
              id="prediction-filter"
              className="history-filter-select"
              value={prediction}
              onChange={(event) =>
                handleFilterChange(setPrediction, event.target.value)
              }
            >
              <option value="">All Predictions</option>
              <option value="Phishing">Phishing</option>
              <option value="Suspicious">Suspicious</option>
              <option value="Legitimate">Legitimate</option>
            </select>
          </div>
        </div>
      </section>

      {/* Scan History Table */}
      <section className="panel history-table-panel">
        <div className="panel-heading">
          <div>
            <span className="eyebrow">YOUR ACTIVITY</span>
            <h3>All Scans</h3>
            <p>
              {total.toLocaleString('en-IN')} total records
            </p>
          </div>

          <span className="panel-icon">
            <History size={19} />
          </span>
        </div>

        {loading ? (
          <PageLoader message="Updating scan history..." />
        ) : filteredScans.length > 0 ? (
          <>
            <div className="table-responsive">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Type</th>
                    <th>Input</th>
                    <th>Prediction</th>
                    <th>Risk</th>
                    <th>Confidence</th>
                    <th>Date</th>
                    <th>Details</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredScans.map((scan) => (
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
                        <StatusBadge status={scan.prediction} />
                      </td>

                      <td>
                        <StatusBadge status={scan.risk_level} />
                      </td>

                      <td>
                        {scan.confidence != null
                          ? `${Number(scan.confidence).toFixed(2)}%`
                          : '—'}
                      </td>

                      <td>{formatDate(scan.created_at)}</td>

                      <td>
                        <button
                          type="button"
                          className="icon-button"
                          title="View scan details"
                          aria-label={`View scan ${scan.id} details`}
                          onClick={() => handleViewDetails(scan.id)}
                        >
                          <Eye size={17} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="pagination">
              <span>
                Page {page + 1} of {Math.max(totalPages, 1)}
              </span>

              <div>
                <button
                  type="button"
                  className="icon-button"
                  disabled={page === 0 || loading}
                  onClick={() => setPage((current) => current - 1)}
                  aria-label="Previous page"
                >
                  <ChevronLeft size={18} />
                </button>

                <button
                  type="button"
                  className="icon-button"
                  disabled={page + 1 >= totalPages || loading}
                  onClick={() => setPage((current) => current + 1)}
                  aria-label="Next page"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </>
        ) : (
          <EmptyState
            title={
              search || hasActiveFilters
                ? 'No matching scans found'
                : 'No scans found'
            }
            description={
              search || hasActiveFilters
                ? 'Try changing your search or filters.'
                : 'Your completed URL and email scans will appear here.'
            }
          />
        )}
      </section>

      {/* Scan Details Modal */}
      {selectedScan && (
        <div
          className="modal-overlay"
          role="presentation"
          onClick={() => setSelectedScan(null)}
        >
          <section
            className="panel scan-details-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="scan-details-title"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="panel-heading">
              <div>
                <span className="eyebrow">SCAN DETAILS</span>
                <h3 id="scan-details-title">
                  Scan #{selectedScan.id}
                </h3>
              </div>

              <button
                type="button"
                className="icon-button"
                onClick={() => setSelectedScan(null)}
                aria-label="Close details"
              >
                <X size={19} />
              </button>
            </div>

            <div className="result-metrics">
              <div className="result-metric">
                <span>Type</span>
                <strong>{selectedScan.scan_type || '—'}</strong>
              </div>

              <div className="result-metric">
                <span>Prediction</span>
                <StatusBadge status={selectedScan.prediction} />
              </div>

              <div className="result-metric">
                <span>Risk Level</span>
                <StatusBadge status={selectedScan.risk_level} />
              </div>

              <div className="result-metric">
                <span>Confidence</span>
                <strong>
                  {selectedScan.confidence != null
                    ? `${Number(selectedScan.confidence).toFixed(2)}%`
                    : '—'}
                </strong>
              </div>
            </div>

            <div className="result-details">
              <h4>Input Data</h4>
              <pre>
                {selectedScan.input_data || 'No input data available'}
              </pre>
            </div>

            {selectedScan.result_details && (
              <div className="result-details">
                <h4>Result Details</h4>
                <pre>
                  {typeof selectedScan.result_details === 'string'
                    ? selectedScan.result_details
                    : JSON.stringify(
                        selectedScan.result_details,
                        null,
                        2
                      )}
                </pre>
              </div>
            )}

            <p className="input-helper">
              Scanned on {formatDate(selectedScan.created_at)}
            </p>
          </section>
        </div>
      )}
    </div>
  );
}
