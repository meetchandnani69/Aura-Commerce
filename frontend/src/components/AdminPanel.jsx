import React, { useState, useEffect } from 'react';
import { Eye, Trash2, RefreshCw, X, Save } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminPanel = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [leads, setLeads] = useState([]);
  const [stats, setStats] = useState({ total: 0, new: 0, contacted: 0, converted: 0 });
  const [loading, setLoading] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [editNotes, setEditNotes] = useState('');
  const [editStatus, setEditStatus] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      // Test credentials by fetching leads
      const response = await axios.get(`${API}/leads/all`, {
        params: { username, password }
      });
      setIsAuthenticated(true);
      setLeads(response.data);
      fetchStats();
    } catch (error) {
      alert('Invalid credentials');
    }
  };

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${API}/leads/all`, {
        params: { username, password }
      });
      setLeads(response.data);
    } catch (error) {
      console.error('Error fetching leads:', error);
    }
    setLoading(false);
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API}/leads/stats`, {
        params: { username, password }
      });
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleUpdateLead = async (leadId) => {
    try {
      await axios.put(
        `${API}/leads/update/${leadId}`,
        {
          status: editStatus || undefined,
          notes: editNotes || undefined
        },
        {
          params: { username, password }
        }
      );
      setSelectedLead(null);
      fetchLeads();
      fetchStats();
    } catch (error) {
      alert('Error updating lead');
    }
  };

  const handleDeleteLead = async (leadId) => {
    if (!window.confirm('Are you sure you want to delete this lead?')) return;
    
    try {
      await axios.delete(`${API}/leads/delete/${leadId}`, {
        params: { username, password }
      });
      fetchLeads();
      fetchStats();
    } catch (error) {
      alert('Error deleting lead');
    }
  };

  const openLeadDetails = (lead) => {
    setSelectedLead(lead);
    setEditNotes(lead.notes || '');
    setEditStatus(lead.status);
  };

  if (!isAuthenticated) {
    return (
      <div className="admin-login">
        <div className="admin-login-card">
          <h2>Admin Login</h2>
          <form onSubmit={handleLogin}>
            <div className="form-group">
              <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="form-input"
                required
              />
            </div>
            <div className="form-group">
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="form-input"
                required
              />
            </div>
            <button type="submit" className="btn-primary">
              Login
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-panel">
      <div className="admin-header">
        <h1>Aura Commerce - Lead Management</h1>
        <button onClick={fetchLeads} className="btn-refresh">
          <RefreshCw size={20} />
          Refresh
        </button>
      </div>

      <div className="admin-stats">
        <div className="stat-card">
          <h3>Total Leads</h3>
          <p className="stat-number">{stats.total}</p>
        </div>
        <div className="stat-card stat-new">
          <h3>New</h3>
          <p className="stat-number">{stats.new}</p>
        </div>
        <div className="stat-card stat-contacted">
          <h3>Contacted</h3>
          <p className="stat-number">{stats.contacted}</p>
        </div>
        <div className="stat-card stat-converted">
          <h3>Converted</h3>
          <p className="stat-number">{stats.converted}</p>
        </div>
      </div>

      <div className="admin-table">
        <table>
          <thead>
            <tr>
              <th>Date</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((lead) => (
              <tr key={lead.id}>
                <td>{new Date(lead.created_at).toLocaleDateString()}</td>
                <td>{lead.name}</td>
                <td>{lead.email}</td>
                <td>{lead.phone || '-'}</td>
                <td>
                  <span className={`status-badge status-${lead.status}`}>
                    {lead.status}
                  </span>
                </td>
                <td className="action-buttons">
                  <button
                    onClick={() => openLeadDetails(lead)}
                    className="btn-icon"
                    title="View Details"
                  >
                    <Eye size={18} />
                  </button>
                  <button
                    onClick={() => handleDeleteLead(lead.id)}
                    className="btn-icon btn-delete"
                    title="Delete"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedLead && (
        <div className="modal-overlay" onClick={() => setSelectedLead(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Lead Details</h2>
              <button onClick={() => setSelectedLead(null)} className="btn-close">
                <X size={24} />
              </button>
            </div>
            
            <div className="modal-body">
              <div className="lead-detail">
                <label>Name:</label>
                <p>{selectedLead.name}</p>
              </div>
              <div className="lead-detail">
                <label>Email:</label>
                <p>{selectedLead.email}</p>
              </div>
              <div className="lead-detail">
                <label>Phone:</label>
                <p>{selectedLead.phone || '-'}</p>
              </div>
              <div className="lead-detail">
                <label>Message:</label>
                <p className="lead-message">{selectedLead.message}</p>
              </div>
              <div className="lead-detail">
                <label>Created:</label>
                <p>{new Date(selectedLead.created_at).toLocaleString()}</p>
              </div>
              
              <div className="form-group">
                <label>Status:</label>
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className="form-select"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="converted">Converted</option>
                  <option value="closed">Closed</option>
                </select>
              </div>
              
              <div className="form-group">
                <label>Notes:</label>
                <textarea
                  value={editNotes}
                  onChange={(e) => setEditNotes(e.target.value)}
                  className="form-textarea"
                  rows="4"
                  placeholder="Add notes about this lead..."
                />
              </div>
            </div>
            
            <div className="modal-footer">
              <button
                onClick={() => handleUpdateLead(selectedLead.id)}
                className="btn-primary"
              >
                <Save size={20} />
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminPanel;