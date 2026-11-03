import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';
import Footer from '../components/Footer.jsx';
import CursorTracker from '../components/CursorTracker.jsx';

export default function PublicLayout() {
  return (
    <>
      <CursorTracker />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
