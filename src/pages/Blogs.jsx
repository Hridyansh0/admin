import { useEffect, useState } from 'react';
import { api } from '../api';
import { Plus, Edit2, Trash2, FileText, Search, X, Save } from 'lucide-react';

const EMPTY_BLOG = { title: '', content: '', excerpt: '', category: 'Technology', tags: '', status: 'published', coverImage: '' };
const CATEGORIES = ['Technology', 'Design', 'Marketing', 'Business', 'Development', 'News', 'General'];

function BlogForm({ blog, onSave, onCancel, loading }) {
  const [form, setForm] = useState(blog || EMPTY_BLOG);

  function set(field, val) { setForm(p => ({ ...p, [field]: val })); }

  function handleSubmit(e) {
    e.preventDefault();
    const data = { ...form, tags: typeof form.tags === 'string' ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : form.tags };
    onSave(data);
  }

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl w-full max-w-2xl my-8 shadow-2xl">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-bold text-slate-800">{blog?._id ? 'Blog Edit Karo' : 'Naya Blog Likhein'}</h3>
          <button onClick={onCancel} className="text-slate-400 hover:text-slate-600 w-8 h-8 rounded-xl hover:bg-slate-100 flex items-center justify-center">
            <X className="w-5 h-5" />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Title *</label>
            <input className="input-field" placeholder="Blog ka title..." value={form.title} onChange={e => set('title', e.target.value)} required />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Category</label>
              <select className="input-field" value={form.category} onChange={e => set('category', e.target.value)}>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">Status</label>
              <select className="input-field" value={form.status} onChange={e => set('status', e.target.value)}>
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Cover Image URL</label>
            <input className="input-field" placeholder="https://..." value={form.coverImage} onChange={e => set('coverImage', e.target.value)} />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Excerpt (Short Summary)</label>
            <textarea className="input-field resize-none" rows={2} placeholder="Short summary..." value={form.excerpt} onChange={e => set('excerpt', e.target.value)} />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Content *</label>
            <textarea className="input-field resize-none" rows={8} placeholder="Blog ka poora content yahan likhein..." value={form.content} onChange={e => set('content', e.target.value)} required />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Tags (comma separated)</label>
            <input className="input-field" placeholder="react, web, design" value={typeof form.tags === 'string' ? form.tags : form.tags?.join(', ')} onChange={e => set('tags', e.target.value)} />
          </div>

          <div className="flex gap-3 pt-2">
            <button type="submit" disabled={loading} className="btn-primary flex-1 justify-center">
              {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div> : <Save className="w-4 h-4" />}
              {blog?._id ? 'Update Karo' : 'Publish Karo'}
            </button>
            <button type="button" onClick={onCancel} className="btn-secondary">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editBlog, setEditBlog] = useState(null);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');
  const [msg, setMsg] = useState('');

  const load = async () => {
    try { const res = await api.getBlogs(); setBlogs(res.blogs); }
    catch (e) { console.error(e); }
    finally { setLoading(false); }
  };

  useEffect(() => { load(); }, []);

  function flash(m) { setMsg(m); setTimeout(() => setMsg(''), 3000); }

  async function handleSave(data) {
    setSaving(true);
    try {
      if (editBlog?._id) {
        await api.updateBlog(editBlog._id, data);
        flash('✅ Blog update ho gaya!');
      } else {
        await api.createBlog(data);
        flash('✅ Blog publish ho gaya!');
      }
      setShowForm(false);
      setEditBlog(null);
      await load();
    } catch (e) { flash('❌ Error: ' + e.message); }
    finally { setSaving(false); }
  }

  async function handleDelete(id) {
    if (!confirm('Kya aap sure hain? Blog delete ho jayega.')) return;
    try { await api.deleteBlog(id); flash('✅ Blog delete ho gaya!'); await load(); }
    catch (e) { flash('❌ Error: ' + e.message); }
  }

  const filtered = blogs.filter(b => b.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Blog Posts</h2>
          <p className="text-slate-500 text-sm">{blogs.length} total posts</p>
        </div>
        <button className="btn-primary" onClick={() => { setEditBlog(null); setShowForm(true); }}>
          <Plus className="w-4 h-4" /> Naya Blog
        </button>
      </div>

      {msg && (
        <div className={`p-3 rounded-xl text-sm font-medium ${msg.startsWith('✅') ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>
          {msg}
        </div>
      )}

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input className="input-field pl-10 max-w-sm" placeholder="Blog search karo..." value={search} onChange={e => setSearch(e.target.value)} />
      </div>

      {/* Table */}
      <div className="card overflow-hidden">
        {loading ? (
          <div className="p-10 text-center">
            <div className="w-8 h-8 border-2 border-brand-200 border-t-brand-600 rounded-full animate-spin mx-auto"></div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center">
            <FileText className="w-12 h-12 text-slate-200 mx-auto mb-3" />
            <p className="text-slate-400 text-sm">Koi blog nahi mila</p>
            <button className="btn-primary mt-4 mx-auto" onClick={() => setShowForm(true)}>
              <Plus className="w-4 h-4" /> Pehla Blog Likhein
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-100 bg-slate-50">
                  <th className="text-left p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Title</th>
                  <th className="text-left p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Category</th>
                  <th className="text-left p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="text-left p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                  <th className="text-right p-4 text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map(blog => (
                  <tr key={blog._id} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                          <FileText className="w-5 h-5 text-blue-500" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-800 line-clamp-1">{blog.title}</p>
                          <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">{blog.excerpt}</p>
                        </div>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="badge-blue">{blog.category}</span>
                    </td>
                    <td className="p-4">
                      <span className={blog.status === 'published' ? 'badge-green' : 'badge-gray'}>
                        {blog.status}
                      </span>
                    </td>
                    <td className="p-4 text-sm text-slate-500">
                      {new Date(blog.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="p-4">
                      <div className="flex items-center gap-2 justify-end">
                        <button
                          onClick={() => { setEditBlog(blog); setShowForm(true); }}
                          className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-lg transition-colors">
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(blog._id)}
                          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showForm && (
        <BlogForm blog={editBlog} onSave={handleSave} onCancel={() => { setShowForm(false); setEditBlog(null); }} loading={saving} />
      )}
    </div>
  );
}
