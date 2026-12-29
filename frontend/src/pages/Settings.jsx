
import { useCallback, useEffect, useState } from 'react';
import {
  User,
  Mail,
  ShieldCheck,
  CalendarDays,
  LockKeyhole,
  RefreshCw,
  Settings as SettingsIcon,
  ShieldAlert,
  CircleCheck,
  CircleX,
  Palette,
  PanelLeft,
  LayoutDashboard,
  BarChart3,
  Filter,
  Clock,
} from 'lucide-react';

import { authService } from '../services/authService';
import { getErrorMessage } from '../services/api';

import {
  PageLoader,
  ErrorMessage,
  EmptyState,
  StatusBadge,
} from '../components/common/UI.jsx';

const DEFAULT_PREFERENCES = {
  theme: 'dark',
  sidebar: 'expanded',
  density: 'comfortable',
  chartAnimations: true,
  defaultScanFilter: '',
  timeFormat: '12',
};

function getPreferenceKey(userId) {
  return `cybernex_preferences_${userId}`;
}

function loadPreferences(userId) {
  if (!userId) return DEFAULT_PREFERENCES;

  try {
    const stored = localStorage.getItem(getPreferenceKey(userId));

    if (!stored) return DEFAULT_PREFERENCES;

    return {
      ...DEFAULT_PREFERENCES,
      ...JSON.parse(stored),
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

function ProfileItem({ icon: Icon, label, value }) {
  return (
    <div className="settings-profile-item">
      <div className="settings-item-icon">
        <Icon size={19} />
      </div>

      <div className="settings-item-content">
        <span>{label}</span>
        <strong>{value || 'Not available'}</strong>
      </div>
    </div>
  );
}

function SecurityItem({ icon: Icon, title, description, status }) {
  return (
    <div className="settings-security-item">
      <div className="settings-security-icon">
        <Icon size={19} />
      </div>

      <div>
        <strong>{title}</strong>
        <p>{description}</p>
      </div>

      <StatusBadge status={status} />
    </div>
  );
}

function PreferenceSelect({ icon: Icon, title, description, value, onChange, options }) {
  return (
    <div className="settings-preference-item">
      <div className="settings-preference-info">
        <div className="settings-preference-icon">
          <Icon size={19} />
        </div>

        <div>
          <strong>{title}</strong>
          <p>{description}</p>
        </div>
      </div>

      <select
        className="settings-preference-select"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-label={title}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function PreferenceToggle({ title, description, checked, onChange }) {
  return (
    <label className="settings-preference-item settings-toggle-item">
      <div className="settings-preference-info">
        <div className="settings-preference-icon">
          <BarChart3 size={19} />
        </div>

        <div>
          <strong>{title}</strong>
          <p>{description}</p>
        </div>
      </div>

      <input
        type="checkbox"
        className="settings-preference-toggle"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
    </label>
  );
}

export default function Settings() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [preferences, setPreferences] = useState(DEFAULT_PREFERENCES);
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);

  const loadProfile = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await authService.me();
      const profile = response?.user ?? response;

      setUser(profile);
      setPreferences(loadPreferences(profile?.id));
      setPreferencesLoaded(true);
    } catch (err) {
      setUser(null);
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;

    const fetchProfile = async () => {
      try {
        const response = await authService.me();
        const profile = response?.user ?? response;

        if (active) {
          setUser(profile);
          setPreferences(loadPreferences(profile?.id));
          setPreferencesLoaded(true);
        }
      } catch (err) {
        if (active) {
          setUser(null);
          setError(getErrorMessage(err));
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchProfile();

    return () => {
      active = false;
    };
  }, []);

  const updatePreference = (key, value) => {
    if (!user?.id || !preferencesLoaded) return;

    const updatedPreferences = {
      ...preferences,
      [key]: value,
    };

    setPreferences(updatedPreferences);

    try {
      localStorage.setItem(
        getPreferenceKey(user.id),
        JSON.stringify(updatedPreferences)
      );

      window.dispatchEvent(
        new CustomEvent('cybernex:preferences-updated', {
          detail: updatedPreferences,
        })
      );
    } catch {
      setError('Unable to save preferences in this browser.');
    }
  };

  if (loading) {
    return <PageLoader message="Loading account settings..." />;
  }

  const accountActive = user?.is_active === true;
  const emailVerified = user?.is_verified === true;

  const accountCreated = user?.created_at
    ? new Date(user.created_at).toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      })
    : 'Not available';

  return (
    <div className="settings-page">
      <div className="page-welcome">
        <div>
          <span className="eyebrow">ACCOUNT PREFERENCES</span>
          <h2>Settings</h2>
          <p>
            Manage your workspace preferences, profile information and account security.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={loadProfile}
          disabled={loading}
        >
          <RefreshCw size={17} />
          Refresh
        </button>
      </div>

      {error && <ErrorMessage message={error} />}

      {user ? (
        <>
          <section className="panel settings-section">
            <div className="panel-heading">
              <div>
                <h3>Appearance & Personalization</h3>
                <p>Customize the look and feel of your workspace.</p>
              </div>

              <Palette size={20} />
            </div>

            <div className="settings-preferences-list">
              <PreferenceSelect
                icon={Palette}
                title="Color Theme"
                description="Choose your preferred dashboard appearance."
                value={preferences.theme}
                onChange={(value) => updatePreference('theme', value)}
                options={[
                  { value: 'dark', label: 'Dark Blue' },
                  { value: 'light', label: 'Light Cream' },
                ]}
              />

              <PreferenceSelect
                icon={PanelLeft}
                title="Sidebar"
                description="Choose whether the dashboard sidebar stays expanded or collapsed."
                value={preferences.sidebar}
                onChange={(value) => updatePreference('sidebar', value)}
                options={[
                  { value: 'expanded', label: 'Expanded' },
                  { value: 'collapsed', label: 'Collapsed' },
                ]}
              />

              <PreferenceSelect
                icon={LayoutDashboard}
                title="Dashboard Density"
                description="Adjust the spacing between dashboard elements."
                value={preferences.density}
                onChange={(value) => updatePreference('density', value)}
                options={[
                  { value: 'comfortable', label: 'Comfortable' },
                  { value: 'compact', label: 'Compact' },
                ]}
              />
            </div>
          </section>

          <section className="panel settings-section">
            <div className="panel-heading">
              <div>
                <h3>Dashboard Preferences</h3>
                <p>Control charts and default scan history behavior.</p>
              </div>

              <LayoutDashboard size={20} />
            </div>

            <div className="settings-preferences-list">
              <PreferenceToggle
                title="Chart Animations"
                description="Enable or disable animations in supported dashboard charts."
                checked={preferences.chartAnimations}
                onChange={(value) => updatePreference('chartAnimations', value)}
              />

              <PreferenceSelect
                icon={Filter}
                title="Default Scan History Filter"
                description="Choose which scan records appear by default."
                value={preferences.defaultScanFilter}
                onChange={(value) => updatePreference('defaultScanFilter', value)}
                options={[
                  { value: '', label: 'All Scan Types' },
                  { value: 'url', label: 'URL Scans' },
                  { value: 'email', label: 'Email Scans' },
                ]}
              />
            </div>
          </section>

          <section className="panel settings-section">
            <div className="panel-heading">
              <div>
                <h3>Interface Preferences</h3>
                <p>Choose how dates and times appear in your workspace.</p>
              </div>

              <Clock size={20} />
            </div>

            <div className="settings-preferences-list">
              <PreferenceSelect
                icon={Clock}
                title="Date & Time Format"
                description="Select your preferred time display format."
                value={preferences.timeFormat}
                onChange={(value) => updatePreference('timeFormat', value)}
                options={[
                  { value: '12', label: '12-hour format' },
                  { value: '24', label: '24-hour format' },
                ]}
              />
            </div>
          </section>

          <section className="panel settings-profile-card">
            <div className="settings-profile-header">
              <div className="settings-avatar">
                <User size={30} />
              </div>

              <div>
                <h3>{user.name || 'CYBERNEX User'}</h3>
                <p>{user.email || 'Email not available'}</p>
              </div>

              <StatusBadge
                status={accountActive ? 'Active' : 'Inactive'}
              />
            </div>
          </section>

          <section className="panel settings-section">
            <div className="panel-heading">
              <div>
                <h3>Profile Information</h3>
                <p>Your registered account details</p>
              </div>

              <SettingsIcon size={20} />
            </div>

            <div className="settings-profile-list">
              <ProfileItem
                icon={User}
                label="Full Name"
                value={user.name}
              />

              <ProfileItem
                icon={Mail}
                label="Email Address"
                value={user.email}
              />

              <ProfileItem
                icon={CalendarDays}
                label="Account Created"
                value={accountCreated}
              />
            </div>
          </section>

          <section className="panel settings-section">
            <div className="panel-heading">
              <div>
                <h3>Account Security</h3>
                <p>Verification and account protection status</p>
              </div>

              <ShieldCheck size={20} />
            </div>

            <div className="settings-security-list">
              <SecurityItem
                icon={emailVerified ? CircleCheck : CircleX}
                title="Email Verification"
                description={
                  emailVerified
                    ? 'Your email address is verified.'
                    : 'Your email address is not verified.'
                }
                status={emailVerified ? 'Verified' : 'Unverified'}
              />

              <SecurityItem
                icon={accountActive ? ShieldCheck : ShieldAlert}
                title="Account Status"
                description={
                  accountActive
                    ? 'Your account is currently active.'
                    : 'Your account is currently inactive.'
                }
                status={accountActive ? 'Active' : 'Inactive'}
              />

              <SecurityItem
                icon={LockKeyhole}
                title="Authentication"
                description="Your account is protected by CYBERNEX authentication."
                status="Protected"
              />
            </div>
          </section>
        </>
      ) : (
        <section className="panel">
          <EmptyState
            title="Profile Information Unavailable"
            description={
              error
                ? 'Your account details could not be loaded. Please refresh the page and try again.'
                : 'No account information was returned by the server.'
            }
            icon={User}
          />
        </section>
      )}
    </div>
  );
}
