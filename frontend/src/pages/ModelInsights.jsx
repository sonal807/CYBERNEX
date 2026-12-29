
import { useCallback, useEffect, useState } from 'react';
import {
  BrainCircuit,
  Target,
  Crosshair,
  Activity,
  Database,
  RefreshCw,
  BarChart3,
} from 'lucide-react';

import { modelService } from '../services/modelService';
import { getErrorMessage } from '../services/api';

import {
  PageLoader,
  ErrorMessage,
  EmptyState,
} from '../components/common/UI.jsx';

function formatMetric(value) {
  if (value === null || value === undefined) {
    return '—';
  }

  const number = Number(value);

  if (!Number.isFinite(number)) {
    return '—';
  }

  return `${(number * 100).toFixed(2)}%`;
}

function MetricCard({ label, value, icon: Icon }) {
  return (
    <div className="result-metric">
      <span>{label}</span>
      <strong>{formatMetric(value)}</strong>
      {Icon && <Icon size={17} />}
    </div>
  );
}

export default function ModelInsights() {
  const [models, setModels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadModels = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await modelService.getModelInsights();

      setModels(Array.isArray(response) ? response : []);
    } catch (err) {
      setError(getErrorMessage(err));
      setModels([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const fetchModels = async () => {
      try {
        const response = await modelService.getModelInsights();

        if (active) {
          setModels(Array.isArray(response) ? response : []);
          setError('');
        }
      } catch (err) {
        if (active) {
          setError(getErrorMessage(err));
          setModels([]);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchModels();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <PageLoader message="Loading model insights..." />;
  }

  return (
    <div className="model-insights-page">
      <div className="page-welcome">
        <div>
          <span className="eyebrow">MACHINE LEARNING</span>
          <h2>Model Insights</h2>
          <p>
            Explore the performance metrics of CYBERNEX detection models.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={loadModels}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {error && <ErrorMessage message={error} />}

      {models.length > 0 ? (
        <>
          <div className="stats-grid">
            <div className="panel stat-card">
              <div className="stat-card-top">
                <span>Available Models</span>
                <BrainCircuit size={20} />
              </div>

              <strong className="stat-card-value">
                {models.length}
              </strong>

              <p className="stat-card-subtitle">
                Registered detection models
              </p>
            </div>

            <div className="panel stat-card">
              <div className="stat-card-top">
                <span>Detection Types</span>
                <Database size={20} />
              </div>

              <strong className="stat-card-value">
                {new Set(models.map((model) => model.model_type)).size}
              </strong>

              <p className="stat-card-subtitle">
                Model categories
              </p>
            </div>
          </div>

          <div className="model-grid">
            {models.map((model, index) => (
              <section
                className="panel model-card"
                key={`${model.model_name}-${index}`}
              >
                <div className="panel-heading">
                  <div className="model-title">
                    <span className="model-icon">
                      <BrainCircuit size={23} />
                    </span>

                    <div>
                      <h3>{model.model_name}</h3>
                      <p>{model.model_type || 'Detection Model'}</p>
                    </div>
                  </div>

                  <span className="status-badge status-safe">
                    Active
                  </span>
                </div>

                <div className="model-metrics">
                  <MetricCard
                    label="Accuracy"
                    value={model.accuracy}
                    icon={Target}
                  />

                  <MetricCard
                    label="Precision"
                    value={model.precision}
                    icon={Crosshair}
                  />

                  <MetricCard
                    label="Recall"
                    value={model.recall}
                    icon={Activity}
                  />

                  <MetricCard
                    label="F1 Score"
                    value={model.f1_score}
                    icon={BarChart3}
                  />
                </div>

                {model.dataset_name && (
                  <div className="model-dataset">
                    <Database size={16} />
                    <span>
                      Dataset: {model.dataset_name}
                    </span>
                  </div>
                )}
              </section>
            ))}
          </div>
        </>
      ) : (
        <section className="panel">
          <EmptyState
            title="No model insights available"
            description={
              error
                ? 'Model information could not be loaded from the backend.'
                : 'The backend has not returned any registered model metrics yet.'
            }
            icon={BrainCircuit}
          />
        </section>
      )}
    </div>
  );
}
