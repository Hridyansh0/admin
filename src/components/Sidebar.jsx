import { useState } from 'react';
import { Zap, LayoutDashboard, FileText, Briefcase, MessageSquare, LogOut, ChevronLeft, Menu } from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'blogs', label: 'Blog Posts', icon: FileText },
  { id: 'jobs', label: 'Job Listings', icon: Briefcase },
  { id: 'inquiries', label: 'Inquiries', icon: MessageSquare },
  { id: 'jobRequests', label: 'Job Requests', icon: Briefcase },
];

export default function Sidebar({ currentPage, onNavigate, admin, onLogout, unreadCount }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white shadow-lg">
        <Menu className="w-5 h-5" />
      </button>

      <aside
        className={`fixed left-0 top-0 h-screen bg-white border-r border-slate-100 flex flex-col transition-all duration-300 z-40 shadow-xl
          ${collapsed ? '-translate-x-full lg:translate-x-0 lg:w-20' : 'translate-x-0 w-[260px]'}`}>

        {/* Logo */}
        <div className="p-5 border-b border-slate-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <Zap className="w-5 h-5 text-white" fill="white" />
            </div>
            {!collapsed && (
              <div>
                <h1 className="font-bold text-slate-800 text-sm leading-tight">Deific Digital</h1>
                <p className="text-xs text-slate-400">Admin Panel</p>
              </div>
            )}
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="hidden lg:block ml-auto text-slate-400 hover:text-slate-600">
              <ChevronLeft className={`w-4 h-4 transition-transform ${collapsed ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              className={`sidebar-link w-full ${currentPage === id ? 'active' : 'text-slate-600'}`}>
              <div className="relative">
                <Icon className="w-4.5 h-4.5 flex-shrink-0" style={{ width: '18px', height: '18px' }} />
                {id === 'inquiries' && unreadCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-red-500 rounded-full text-white text-[10px] flex items-center justify-center font-bold">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </div>
              {!collapsed && <span>{label}</span>}
              {!collapsed && id === 'inquiries' && unreadCount > 0 && (
                <span className="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-bold">
                  {unreadCount}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* User & Logout */}
        <div className="p-4 border-t border-slate-100">
          {!collapsed && (
            <div className="flex items-center gap-3 px-3 py-2 mb-2">
              <div className="w-8 h-8 bg-gradient-to-br from-brand-500 to-indigo-600 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                {admin?.name?.charAt(0) || 'A'}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-800 truncate">{admin?.name || 'Admin'}</p>
                <p className="text-xs text-slate-400 truncate">{admin?.email}</p>
              </div>
            </div>
          )}
          <button
            onClick={onLogout}
            className="sidebar-link w-full text-red-500 hover:bg-red-50 hover:text-red-600">
            <LogOut style={{ width: '18px', height: '18px' }} className="flex-shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {!collapsed && (
        <div className="lg:hidden fixed inset-0 bg-black/50 z-30" onClick={() => setCollapsed(true)} />
      )}
    </>
  );
}
