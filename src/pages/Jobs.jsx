import { useEffect, useState } from 'react';
import { api } from '../api';
import { Plus, Edit2, Trash2, Briefcase, Search, X, Save, MapPin, Clock } from 'lucide-react';

const EMPTY_JOB = { title: '', description: '', location: 'Remote', type: 'Full-time', salary: '', requirements: '', status: 'active' };
const JOB_TYPES = ['Full-time', 'Part-time', 'Contract', 'Internship', 'Freelance'];

function JobForm({ job, onSave, onCancel, loading }) {
  const [form, setForm] = useState(job ? { ...job, requirements: Array.isArray(job.requirements) ? job.requirements.join('\n') : job.requirements } : EMPTY_JOB);

  function set(field, val) { setForm(p => ({ ...p, [field]: val })); }

  function handleSubmit(e) {
    e.preventDefault();
    const data = {
      ...form,
      requirements: typeof form.requirements === 'string'
        ? form.requirements.split('\n').map(r => r.trim()).filter(Boolean)
        : form.requirements
    };
    onSave(data);
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-2xl my-8 shadow-2xl">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-800">{job?.id ? 'Job Edit Karo' : 'Naya Job Post Karo'}</h3>
          <button onClick={onCancel} className="text-slate-400 hover:text-slate-600 w-8 h-8 rounded-xl hover:bg-slate-100 flex items-center justify-center">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Job Title *</label>
            <input className="input-field" placeholder="e.g. Senior React Developer" value={form.title} onChange={e => set('title', e.target.value)} required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Job Type</label>
              <select className="input-field" value={form.type} onChange={e => set('type', e.target.value)}>
                {JOB_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Status</label>
              <select className="input-field" value={form.status} onChange={e => set('status', e.target.value)}>
                <option value="active">Active</option>
                <option value="closed">Closed</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Location</label>
              <input className="input-field" placeholder="Remote / Delhi / Mumbai" value={form.location} onChange={e => set('location', e.target.value)} />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Salary / Package</label>
              <input className="input-field" placeholder="e.g. ₹8-12 LPA" value={form.salary} onChange={e => set('salary', e.target.value)} />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Job Description *</label>
            <textarea className="input-field resize-none" rows={5} placeholder="Job ka description..." value={form.description} onChange={e => set('description', e.target.value)} required />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Requirements (ek line mein ek)</label>
            <textarea className="input-field resize-none" rows={4} placeholder="3+ years React experience&#10;TypeScript knowledge&#10;Good communication skills" value={form.requirements} onChange={e => set('requirements', e.target.value)} />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
              {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <Save className="w-4 h-4" />}
              {job?.id ? 'Update Karo' : 'Post Karo'}
            </button>
            <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editJob, setEditJob] = useState(null);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [msg, setMsg] = useState('');

  const load = async () => {
    try { const res = await api.getJobs(); setJobs(res.jobs); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  function flash(m) { setMsg(m); setTimeout(() => setMsg(''), 3000); }

  async function handleSave(data) {
    setSaving(true);
    try {
      if (editJob?.id) { await api.updateJob(editJob.id, data); flash('✅ Job update ho gaya!'); }
      else { await api.createJob(data); flash('✅ Job post ho gaya!'); }
      setShowForm(false); setEditJob(null); await load();
    } catch (e) { flash('❌ Error: ' + e.message); }
    finally { setSaving(false); }
  }

  async function handleDelete(id) {
    if (!confirm('Kya aap sure hain? Job delete ho jayegi.')) return;
    try { await api.deleteJob(id); flash('✅ Job delete ho gaya!'); await load(); }
    catch (e) { flash('❌ Error: ' + e.message); }
  }

  const filtered = jobs.filter(j => j.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Job Listings</h2>
          <p className="text-slate-500 text-sm">{jobs.length} total positions</p>
        </div>
        <button className="btn-primary" onClick={() => { setEditJob(null); setShowForm(true); }}>
          <Plus className="w-4 h-4" /> Naya Job Post
        </button>
      </div>

      {msg && (
        <div className={`p-3 rounded-xl text-sm font-medium ${msg.startsWith('✅') ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
          {msg}
        </div>
      )}

      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input className="input-field pl-10 max-w-sm" placeholder="Job search karo..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {loading ? (
        <div className="card p-10 text-center">
          <div className="w-8 h-8 border-2 border-brand-200 border-t-brand-600 rounded-full animate-spin mx-auto"></div>
        </div>
      ) : filtered.length === 0 ? (
        <div className="card p-10 text-center">
          <Briefcase className="w-12 h-12 text-slate-200 mx-auto mb-3" />
          <p className="text-slate-400 text-sm">Koi job nahi mili</p>
          <button className="btn-primary mt-4 mx-auto" onClick={() => setShowForm(true)}>
            <Plus className="w-4 h-4" /> Pehla Job Post Karo
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map(job => (
            <div key={job.id} className="card p-5 hover:shadow-md transition-all">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-800 text-sm">{job.title}</h3>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1 text-xs text-slate-500">
                        <MapPin className="w-3 h-3" />{job.location}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-slate-500">
                        <Clock className="w-3 h-3" />{job.type}
                      </span>
                    </div>
                    {job.salary && <p className="text-xs text-brand-600 font-semibold mt-1">{job.salary}</p>}
                  </div>
                </div>
                <span className={job.status === 'active' ? 'badge-green' : 'badge-red'}>
                  {job.status}
                </span>
              </div>

              <p className="text-xs text-slate-500 mt-3 line-clamp-2">{job.description}</p>

              {job.requirements?.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1">
                  {job.requirements.slice(0, 3).map((r, i) => (
                    <span key={i} className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{r}</span>
                  ))}
                  {job.requirements.length > 3 && <span className="text-xs text-slate-400">+{job.requirements.length - 3} more</span>}
                </div>
              )}

              <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-100">
                <p className="text-xs text-slate-400">{new Date(job.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                <div className="flex gap-2">
                  <button onClick={() => { setEditJob(job); setShowForm(true); }}
                    className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors">
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button onClick={() => handleDelete(job.id)}
                    className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <JobForm job={editJob} onSave={handleSave} onCancel={() => { setShowForm(false); setEditJob(null); }} loading={saving} />
      )}
    </div>
  );
}
