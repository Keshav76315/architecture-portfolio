import { Routes, Route } from 'react-router-dom';

// Public site
import PublicLayout from './public-site/layouts/PublicLayout.jsx';
import HomePage from './public-site/pages/HomePage.jsx';
import AboutPage from './public-site/pages/AboutPage.jsx';
import ProjectsPage from './public-site/pages/ProjectsPage.jsx';
import ProjectDetailPage from './public-site/pages/ProjectDetailPage.jsx';
import ContactPage from './public-site/pages/ContactPage.jsx';
import CapabilitiesPage from './public-site/pages/CapabilitiesPage.jsx';

// Admin
import AdminLayout from './admin/layouts/AdminLayout.jsx';
import LoginPage from './admin/pages/LoginPage.jsx';
import DashboardPage from './admin/pages/DashboardPage.jsx';
import ProjectsListPage from './admin/pages/ProjectsListPage.jsx';
import ProjectEditorPage from './admin/pages/ProjectEditorPage.jsx';
import InquiriesListPage from './admin/pages/InquiriesListPage.jsx';

export default function App() {
  return (
    <Routes>
      {/* ─── Public Site ─────────────────────────────── */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/work" element={<ProjectsPage />} />
        <Route path="/work/:slug" element={<ProjectDetailPage />} />
        <Route path="/capabilities" element={<CapabilitiesPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        {/* Legacy routes redirect */}
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<ProjectDetailPage />} />
      </Route>

      {/* ─── Admin ───────────────────────────────────── */}
      <Route path="/admin/login" element={<LoginPage />} />
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<DashboardPage />} />
        <Route path="projects" element={<ProjectsListPage />} />
        <Route path="projects/new" element={<ProjectEditorPage />} />
        <Route path="projects/:id/edit" element={<ProjectEditorPage />} />
        <Route path="inquiries" element={<InquiriesListPage />} />
      </Route>
    </Routes>
  );
}
