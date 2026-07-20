import React, { useEffect, useState } from 'react';
import axiosInstance from '../../api/axiosInstance';
import { FiTrash2 } from 'react-icons/fi';

export default function AdminPanel() {
  const [tab, setTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const loadUsers = async () => {
    setIsLoading(true);
    const res = await axiosInstance.get('/admin/users');
    setUsers(res.data);
    setIsLoading(false);
  };

  const loadQuestions = async () => {
    setIsLoading(true);
    const res = await axiosInstance.get('/admin/questions');
    setQuestions(res.data);
    setIsLoading(false);
  };

  useEffect(() => {
    if (tab === 'users') loadUsers();
    if (tab === 'questions') loadQuestions();
  }, [tab]);

  const deleteUser = async (id) => {
    if (!window.confirm('Delete this user?')) return;
    await axiosInstance.delete(`/admin/users/${id}`);
    setUsers((prev) => prev.filter((u) => u._id !== id));
  };

  const toggleRole = async (u) => {
    const newRole = u.role === 'admin' ? 'user' : 'admin';
    const res = await axiosInstance.put(`/admin/users/${u._id}/role`, { role: newRole });
    setUsers((prev) => prev.map((usr) => (usr._id === u._id ? res.data.user : usr)));
  };

  const deleteQuestion = async (id) => {
    if (!window.confirm('Delete this question?')) return;
    await axiosInstance.delete(`/admin/questions/${id}`);
    setQuestions((prev) => prev.filter((q) => q._id !== id));
  };

  const tabBtn = (key, label) => (
    <button
      className="btn"
      style={tab === key ? {} : { background: 'transparent', color: 'var(--primary)', border: '1px solid var(--primary)' }}
      onClick={() => setTab(key)}
    >
      {label}
    </button>
  );

  return (
    <div className="page-container">
      <h1>Admin Panel</h1>
      <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
        {tabBtn('users', 'Manage Users')}
        {tabBtn('questions', 'Manage Questions')}
      </div>

      {isLoading && <p>Loading...</p>}

      {tab === 'users' && !isLoading && (
        <div className="card">
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr style={{ textAlign: 'left', borderBottom: '1px solid var(--border)' }}>
                <th style={{ padding: 8 }}>Name</th>
                <th style={{ padding: 8 }}>Email</th>
                <th style={{ padding: 8 }}>Role</th>
                <th style={{ padding: 8 }}></th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u._id} style={{ borderBottom: '1px solid #f1f1f4' }}>
                  <td style={{ padding: 8 }}>{u.name}</td>
                  <td style={{ padding: 8 }}>{u.email}</td>
                  <td style={{ padding: 8 }}>{u.role}</td>
                  <td style={{ padding: 8, display: 'flex', gap: 8 }}>
                    <button className="btn secondary" onClick={() => toggleRole(u)}>
                      {u.role === 'admin' ? 'Make User' : 'Make Admin'}
                    </button>
                    <button
                      style={{ background: 'none', border: 'none', color: '#dc2626' }}
                      onClick={() => deleteUser(u._id)}
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'questions' && !isLoading && (
        <div style={{ display: 'grid', gap: 10 }}>
          {questions.map((q) => (
            <div key={q._id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontWeight: 600 }}>{q.title}</div>
                <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{q.subject} · {q.difficulty} · {q.company}</div>
              </div>
              <button
                style={{ background: 'none', border: 'none', color: '#dc2626' }}
                onClick={() => deleteQuestion(q._id)}
              >
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
