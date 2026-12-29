
import { useEffect, useState } from 'react';
import {
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from 'react-router-dom';

import {
  LayoutDashboard,
  Link as LinkIcon,
  Mail,
  History,
  BrainCircuit,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';

import useAuth from '../hooks/useAuth';

const navigation = [
  {
    title: 'OVERVIEW',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    title: 'THREAT ANALYSIS',
    items: [
      { label: 'URL Scanner', path: '/url-scanner', icon: LinkIcon },
      { label: 'Email Analyzer', path: '/email-analyzer', icon: Mail },
      { label: 'Scan History', path: '/scan-history', icon: History },
    ],
  },
  {
    title: 'INTELLIGENCE',
    items: [
      { label: 'Model Insights', path: '/model-insights', icon: BrainCircuit },
      { label: 'Reports', path: '/reports', icon: FileText },
    ],
  },
];

const pageTitles = {
  '/dashboard': 'Dashboard',
  '/url-scanner': 'URL Scanner',
  '/email-analyzer': 'Email Analyzer',
  '/scan-history': 'Scan History',
  '/model-insights': 'Model Insights',
  '/reports': 'Reports',
  '/settings': 'Settings',
};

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

export default function DashboardLayout() {
  const { user, logout } = useAuth();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [preferences, setPreferences] = useState(
    () => loadPreferences(user?.id)
  );

  const navigate = useNavigate();
  const location = useLocation();

  const pageTitle = pageTitles[location.pathname] || 'Dashboard';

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

  const isSidebarCollapsed = preferences.sidebar === 'collapsed';

  const handleLogout = async () => {
    try {
      await logout();
    } finally {
      navigate('/login', { replace: true });
    }
  };

  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div
      className={`dashboard-layout ${
        isSidebarCollapsed ? 'sidebar-collapsed' : ''
      }`}
      data-theme={preferences.theme === 'light' ? 'light' : 'dark'}
      data-density={
        preferences.density === 'compact' ? 'compact' : 'comfortable'
      }
    >
      {sidebarOpen && (
        <button
          type="button"
          className="sidebar-overlay"
          aria-label="Close navigation"
          onClick={closeSidebar}
        />
      )}

      <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-brand">
          <NavLink to="/dashboard" onClick={closeSidebar}>
            <img src="/logo.svg" alt="CYBERNEX" />
          </NavLink>

          <button
            type="button"
            className="sidebar-close"
            aria-label="Close menu"
            onClick={closeSidebar}
          >
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-security-status">
          <span className="security-status-icon">
            <ShieldCheck size={17} />
          </span>

          <div>
            <strong>Protection Active</strong>
            <small>AI detection system</small>
          </div>

          <span className="status-dot" />
        </div>

        <nav className="sidebar-navigation">
          {navigation.map((group) => (
            <div className="nav-group" key={group.title}>
              <p className="nav-group-title">{group.title}</p>

              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={closeSidebar}
                    title={isSidebarCollapsed ? item.label : undefined}
                    className={({ isActive }) =>
                      `nav-link ${isActive ? 'nav-link-active' : ''}`
                    }
                  >
                    <Icon size={18} strokeWidth={1.8} />
                    <span>{item.label}</span>
                    <ChevronRight className="nav-chevron" size={15} />
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <NavLink
            to="/settings"
            onClick={closeSidebar}
            title={isSidebarCollapsed ? 'Settings' : undefined}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'nav-link-active' : ''}`
            }
          >
            <Settings size={18} />
            <span>Settings</span>
            <ChevronRight className="nav-chevron" size={15} />
          </NavLink>

          <div className="sidebar-user">
            <div className="user-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>

            <div className="sidebar-user-info">
              <strong>{user?.name || 'User'}</strong>
              <small>{user?.email || 'Account'}</small>
            </div>

            <button
              type="button"
              className="logout-button"
              title="Logout"
              aria-label="Logout"
              onClick={handleLogout}
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      <div className="dashboard-main">
        <header className="topbar">
          <button
            type="button"
            className="mobile-menu-button"
            aria-label="Open navigation"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu size={22} />
          </button>

          <div className="topbar-heading">
            <h1>{pageTitle}</h1>
            <p>Welcome to your security workspace.</p>
          </div>

          <div className="topbar-right">
            <div className="topbar-status">
              <span className="status-dot" />
              System Online
            </div>

            <div className="topbar-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
          </div>
        </header>

        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
