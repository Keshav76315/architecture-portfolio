import { Outlet, NavLink } from 'react-router-dom';
import './AdminLayout.css';

const ADMIN_NAV = [
  { to: '/admin', label: 'Dashboard', icon: '▦' },
  { to: '/admin/projects', label: 'Projects', icon: '△' },
  { to: '/admin/inquiries', label: 'Inquiries', icon: '✉' },
  { to: '/admin/media', label: 'Media', icon: '▣' },
];

export default function AdminLayout() {
  return (
    <div className="admin-layout" id="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar__header">
          <h2 className="admin-sidebar__title">Studio Eclecea</h2>
          <p className="admin-sidebar__subtitle label-md">Internal Admin</p>
        </div>

        <nav className="admin-sidebar__nav">
          {ADMIN_NAV.map(({ to, label, icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/admin'}
              className={({ isActive }) =>
                `admin-sidebar__link ${isActive ? 'admin-sidebar__link--active' : ''}`
              }
            >
              <span className="admin-sidebar__icon">{icon}</span>
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>

      {/* Main content */}
      <div className="admin-main">
        <header className="admin-topbar">
          <p className="label-md">Admin Portal</p>
        </header>
        <div className="admin-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
