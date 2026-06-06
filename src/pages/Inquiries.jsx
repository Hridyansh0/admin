import { useEffect, useState } from 'react';
import { api } from '../api';
import { MessageSquare, Mail, Phone, Trash2, Eye, Search, X, CheckCircle } from 'lucide-react';

function InquiryModal({ inquiry, onClose, onMarkRead, onDelete }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-800">Inquiry Details</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 w-8 h-8 rounded-xl hover:bg-slate-100 flex items-center justify-center">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-4">
         <div className="flex items-center gap-3">
  <div className="w-12 h-12 bg-gradient-to-br from-violet-400 to-purple-600 rounded-2xl flex items-center justify-center text-white text-lg font-bold">
    {inquiry.firstName?.charAt(0)?.toUpperCase()}
  </div>

  <div>
    <h4 className="font-bold text-slate-800">
      {inquiry.firstName} {inquiry.lastName}
    </h4>

    <p className="text-sm text-slate-500">
      Contact Inquiry
    </p>
  </div>
</div>

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <Mail className="w-4 h-4 text-slate-400" />
              <a href={`mailto:${inquiry.email}`} className="text-brand-600 hover:underline">{inquiry.email}</a>
            </div>
            {inquiry.phone && (
              <div className="flex items-center gap-2 text-sm text-slate-600">
                <Phone className="w-4 h-4 text-slate-400" />
                <span>{inquiry.phone}</span>
              </div>
            )}
          </div>

          <div className="bg-slate-50 rounded-2xl p-4">
            <p className="text-sm font-semibold text-slate-600 mb-2">Message:</p>
            <p className="text-sm text-slate-700 leading-relaxed">{inquiry.message}</p>
          </div>

          <p className="text-xs text-slate-400">
            Received: {new Date(inquiry.createdAt).toLocaleString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
        <div className="p-6 border-t border-slate-100 flex gap-3">
          {inquiry.status === 'unread' && (
            <button onClick={() => onMarkRead(inquiry._id)} className="btn-primary flex-1 justify-center">
              <CheckCircle className="w-4 h-4" /> Mark as Read
            </button>
          )}
          <button onClick={() => onDelete(inquiry._id)} className="btn-danger flex-1 justify-center">
            <Trash2 className="w-4 h-4" /> Delete
          </button>
          <button onClick={onClose} className="btn-secondary">Close</button>
        </div>
      </div>
    </div>
  );
}

export default function Inquiries({ onUnreadChange }) {
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState(null);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');
  const [msg, setMsg] = useState('');

  const load = async () => {
    try {
      const res = await api.getInquiries();
      setInquiries(res.inquiries);
      onUnreadChange?.(res.inquiries.filter(i => i.status === 'unread').length);
    } catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  function flash(m) { setMsg(m); setTimeout(() => setMsg(''), 3000); }

  async function handleMarkRead(id) {
    console.log('Marking as read:', id);
    try {
      await api.markRead(id);
      setSelected(prev => prev?._id === id ? { ...prev, status: 'read' } : prev);
      flash('✅ Read mark ho gaya!');
      await load();
    } catch (e) { flash('❌ Error: ' + e.message); }
  }

  async function handleDelete(id) {
    if (!confirm('Kya aap sure hain? Inquiry delete ho jayegi.')) return;
    try {
      await api.deleteInquiry(id);
      setSelected(null);
      flash('✅ Inquiry delete ho gaya!');
      await load();
    } catch (e) { flash('❌ Error: ' + e.message); }
  }

  const filtered = inquiries
  .filter((i) => filter === "all" || i.status === filter)
  .filter(
    (i) =>
      `${i.firstName || ""} ${i.lastName || ""}`
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      (i.email || "")
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      (i.phone || "")
        .toLowerCase()
        .includes(search.toLowerCase())
  );

 
  const unreadCount = inquiries.filter(i => i.status === 'unread').length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Inquiries</h2>
          <p className="text-slate-500 text-sm">{inquiries.length} total • {unreadCount} unread</p>
        </div>
      </div>

      {msg && (
        <div className={`p-3 rounded-xl text-sm font-medium ${msg.startsWith('✅') ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
          {msg}
        </div>
      )}

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input className="input-field pl-10" placeholder="Search inquiries..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <div className="flex gap-2">
          {['all', 'unread', 'read'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filter === f ? 'bg-brand-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}>
              {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="card overflow-hidden">
        {loading ? (
          <div className="p-10 text-center">
            <div className="w-8 h-8 border-2 border-brand-200 border-t-brand-600 rounded-full animate-spin mx-auto"></div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center">
            <MessageSquare className="w-12 h-12 text-slate-200 mx-auto mb-3" />
            <p className="text-slate-400 text-sm">Koi inquiry nahi mili</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {filtered.map(inq => (
              <div key={inq.id}
                onClick={() => setSelected(inq)}
                className={`p-4 flex items-start gap-4 cursor-pointer hover:bg-slate-50 transition-colors ${inq.status === 'unread' ? 'bg-blue-50/30' : ''}`}>
                {/* <div className="w-10 h-10 bg-gradient-to-br from-violet-400 to-purple-600 rounded-2xl flex items-center justify-center text-white font-bold flex-shrink-0">
                  {inq.name.charAt(0).toUpperCase()}
                </div> */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className={`text-sm font-semibold text-slate-800 ${inq.status === 'unread' ? 'font-bold' : ''}`}>{inq.name}</p>
                    {inq.status === 'unread' && (
                      <span className="w-2 h-2 bg-orange-400 rounded-full flex-shrink-0"></span>
                    )}
                  </div>
                  <p className="text-xs text-slate-500 truncate">{inq.subject}</p>
                  <p className="text-xs text-slate-400 mt-0.5 truncate">{inq.message}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-xs text-slate-400">
                    {new Date(inq.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  </p>
                  <span className={inq.status === 'unread' ? 'badge-red mt-1' : 'badge-gray mt-1'} style={{ display: 'inline-flex', marginTop: '4px' }}>
                    {inq.status}
                  </span>
                </div>
                <button className="p-2 text-slate-400 hover:text-brand-600 rounded-lg transition-colors flex-shrink-0">
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {selected && (
        <InquiryModal
          inquiry={selected}
          onClose={() => setSelected(null)}
          onMarkRead={handleMarkRead}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
