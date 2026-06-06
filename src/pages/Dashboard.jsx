import { useEffect, useState } from 'react';
import { api } from '../api';
import { FileText, Briefcase, MessageSquare, TrendingUp, Clock, Eye } from 'lucide-react';

function StatCard({ icon: Icon, label, value, color, sub }) {
  return (
    <div className="card p-6 flex items-start gap-4">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div>
        <p className="text-sm text-slate-500 font-medium">{label}</p>
        <p className="text-3xl font-bold text-slate-800 mt-0.5">{value}</p>
        {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
      </div>
    </div>
  );
}

export default function Dashboard({ onNavigate }) {
  const [stats, setStats] = useState({ blogs: 0, jobs: 0, inquiries: 0, unread: 0 });
  const [recentInquiries, setRecentInquiries] = useState([]);
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [blogsRes, jobsRes, inqRes] = await Promise.all([
          api.getBlogs(),
          api.getJobs(),
          api.getInquiries()
        ]);
        setStats({
          blogs: blogsRes.blogs.length,
          jobs: jobsRes.jobs.length,
          inquiries: inqRes.inquiries.length,
          unread: inqRes.inquiries.filter(i => i.status === 'unread').length
        });
        setRecentInquiries(inqRes.inquiries.slice(0, 5));
        setRecentBlogs(blogsRes.blogs.slice(0, 3));
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <div className="w-8 h-8 border-3 border-brand-200 border-t-brand-600 rounded-full animate-spin" style={{ borderWidth: '3px' }}></div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-800">Dashboard</h2>
        <p className="text-slate-500 text-sm mt-0.5">Aapke Deific Digital ka overview</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={FileText} label="Total Blogs" value={stats.blogs} color="bg-blue-50 text-blue-600" sub="Published posts" />
        <StatCard icon={Briefcase} label="Active Jobs" value={stats.jobs} color="bg-emerald-50 text-emerald-600" sub="Open positions" />
        <StatCard icon={MessageSquare} label="Inquiries" value={stats.inquiries} color="bg-violet-50 text-violet-600" sub="Total received" />
        <StatCard icon={Eye} label="Unread" value={stats.unread} color="bg-orange-50 text-orange-600" sub="Need attention" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent Inquiries */}
        <div className="card">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-semibold text-slate-800">Recent Inquiries</h3>
            <button onClick={() => onNavigate('inquiries')} className="text-xs text-brand-600 font-semibold hover:underline">
              Sab dekho →
            </button>
          </div>
          <div className="divide-y divide-slate-50">
            {recentInquiries.length === 0 ? (
              <p className="p-5 text-sm text-slate-400 text-center">Koi inquiry nahi ayi abhi</p>
            ) : recentInquiries.map(inq => (
              <div key={inq.id} className="p-4 flex items-start gap-3 hover:bg-slate-50 transition-colors">
                {/* <div className="w-9 h-9 bg-gradient-to-br from-violet-400 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {inq.name.charAt(0).toUpperCase()}
                </div> */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-semibold text-slate-800 truncate">{inq.name}</p>
                    {inq.status === 'unread' && (
                      <span className="w-2 h-2 bg-orange-400 rounded-full flex-shrink-0"></span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 truncate">{inq.subject}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{new Date(inq.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Blogs */}
        <div className="card">
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-semibold text-slate-800">Recent Blog Posts</h3>
            <button onClick={() => onNavigate('blogs')} className="text-xs text-brand-600 font-semibold hover:underline">
              Sab dekho →
            </button>
          </div>
          <div className="divide-y divide-slate-50">
            {recentBlogs.length === 0 ? (
              <p className="p-5 text-sm text-slate-400 text-center">Koi blog nahi likha abhi</p>
            ) : recentBlogs.map(blog => (
              <div key={blog.id} className="p-4 flex items-start gap-3 hover:bg-slate-50 transition-colors">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-blue-500" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{blog.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{blog.category} • {new Date(blog.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</p>
                  <span className={blog.status === 'published' ? 'badge-green' : 'badge-gray'} style={{ marginTop: '4px', display: 'inline-flex' }}>
                    {blog.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
