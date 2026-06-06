import { useState, useEffect } from 'react';
import Login from './pages/Login';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Blogs from './pages/Blogs';
import Jobs from './pages/Jobs';
import Inquiries from './pages/Inquiries';
import JobRequests from './pages/JobRequests';

export default function App() {
  const [admin, setAdmin] = useState(null);
  const [page, setPage] = useState('dashboard');
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('deific_admin_token');
    const saved = localStorage.getItem('deific_admin');
    if (token && saved) {
      try { setAdmin(JSON.parse(saved)); }
      catch { localStorage.clear(); }
    }
    setLoading(false);
  }, []);

  function handleLogin(adminData) {
    setAdmin(adminData);
    setPage('dashboard');
  }

  function handleLogout() {
    localStorage.removeItem('deific_admin_token');
    localStorage.removeItem('deific_admin');
    setAdmin(null);
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-10 h-10 border-3 border-brand-200 border-t-brand-600 rounded-full animate-spin" style={{ borderWidth: '3px' }}></div>
    </div>
  );

  if (!admin) return <Login onLogin={handleLogin} />;

  return (
    <div className="min-h-screen bg-slate-50">
      <Sidebar
        currentPage={page}
        onNavigate={setPage}
        admin={admin}
        onLogout={handleLogout}
        unreadCount={unreadCount}
      />
      <main className="lg:pl-[260px] min-h-screen transition-all duration-300">
        <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
          {page === 'dashboard' && <Dashboard onNavigate={setPage} />}
          {page === 'blogs' && <Blogs />}
          {page === 'jobs' && <Jobs />}
          {page === 'inquiries' && <Inquiries onUnreadChange={setUnreadCount} />}
          {page === 'jobRequests' && <JobRequests />}
        </div>
      </main>
    </div>
  );
}
