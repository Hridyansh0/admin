export const BASE_URL = 'https://backend-of-main.onrender.com/api';

function getToken() {
  return localStorage.getItem('deific_admin_token');
}

function authHeaders() {
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${getToken()}`
  };
}

async function request(url, options = {}) {
  const res = await fetch(`${BASE_URL}${url}`, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const api = {
  // Auth
  login: (email, password) => request('/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  }),
  me: () => request('/auth/me', { headers: authHeaders() }),

  // Blogs
  getBlogs: () => request('/blogs/all', { headers: authHeaders() }),
  getBlog: (id) => request(`/blogs/${id}`, { headers: authHeaders() }),
  createBlog: (data) => request('/blogs', { method: 'POST', headers: authHeaders(), body: JSON.stringify(data) }),
  updateBlog: (id, data) => request(`/blogs/${id}`, { method: 'PUT', headers: authHeaders(), body: JSON.stringify(data) }),
  deleteBlog: (id) => request(`/blogs/${id}`, { method: 'DELETE', headers: authHeaders() }),

  // Jobs
  getJobs: () => request('/jobs/all', { headers: authHeaders() }),
  getJob: (id) => request(`/jobs/${id}`, { headers: authHeaders() }),
  createJob: (data) => request('/jobs', { method: 'POST', headers: authHeaders(), body: JSON.stringify(data) }),
  updateJob: (id, data) => request(`/jobs/${id}`, { method: 'PUT', headers: authHeaders(), body: JSON.stringify(data) }),
  deleteJob: (id) => request(`/jobs/${id}`, { method: 'DELETE', headers: authHeaders() }),

  // Inquiries
  getInquiries: () => request('/inquiries', { headers: authHeaders() }),
  markRead: (id) => request(`/inquiries/${id}/read`, { method: 'PATCH', headers: authHeaders() }),
  deleteInquiry: (id) => request(`/inquiries/${id}`, { method: 'DELETE', headers: authHeaders() }),
};
