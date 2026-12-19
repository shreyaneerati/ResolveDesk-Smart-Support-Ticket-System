
import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

const API = 'http://localhost:5000/api/tickets'

function App() {
  const [tickets, setTickets] = useState([])
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [showForm, setShowForm] = useState(false)
  const [editingTicket, setEditingTicket] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  const [form, setForm] = useState({
    title: '',
    description: '',
    customer: '',
    category: 'Technical',
    priority: 'Medium',
    status: 'Open'
  })

  const fetchTickets = async () => {
    try {
      setLoading(true)
      setError('')
      const response = await axios.get(API)
      setTickets(response.data)
    } catch (err) {
      setError('Unable to load tickets. Please check the backend server.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTickets()
  }, [])

  const resetForm = () => {
    setForm({
      title: '',
      description: '',
      customer: '',
      category: 'Technical',
      priority: 'Medium',
      status: 'Open'
    })
    setEditingTicket(null)
  }

  const openCreateForm = () => {
    resetForm()
    setShowForm(true)
  }

  const openEditForm = ticket => {
    setEditingTicket(ticket)
    setForm({
      title: ticket.title || '',
      description: ticket.description || '',
      customer: ticket.customer || '',
      category: ticket.category || 'Technical',
      priority: ticket.priority || 'Medium',
      status: ticket.status || 'Open'
    })
    setShowForm(true)
  }

  const filteredTickets = tickets.filter(ticket => {
    const searchText = search.toLowerCase()

    const matchesSearch =
      ticket.title.toLowerCase().includes(searchText) ||
      ticket.customer.toLowerCase().includes(searchText) ||
      String(ticket._id).toLowerCase().includes(searchText)

    const matchesFilter = filter === 'All' || ticket.status === filter

    return matchesSearch && matchesFilter
  })

  const openCount = tickets.filter(t => t.status === 'Open').length
  const progressCount = tickets.filter(t => t.status === 'In Progress').length
  const resolvedCount = tickets.filter(t => t.status === 'Resolved').length

  const saveTicket = async e => {
    e.preventDefault()

    try {
      setSaving(true)
      setError('')

      if (editingTicket) {
        const response = await axios.put(
          `${API}/${editingTicket._id}`,
          form
        )

        setTickets(tickets.map(ticket =>
          ticket._id === editingTicket._id ? response.data : ticket
        ))
      } else {
        const response = await axios.post(API, form)
        setTickets([response.data, ...tickets])
      }

      resetForm()
      setShowForm(false)
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Failed to save ticket. Please try again.'
      )
    } finally {
      setSaving(false)
    }
  }

  const updateStatus = async (id, status) => {
    try {
      setError('')

      const response = await axios.put(`${API}/${id}`, { status })

      setTickets(tickets.map(ticket =>
        ticket._id === id ? response.data : ticket
      ))
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update ticket status.')
      fetchTickets()
    }
  }

  const deleteTicket = async id => {
    if (!window.confirm('Are you sure you want to delete this ticket?')) {
      return
    }

    try {
      setError('')
      await axios.delete(`${API}/${id}`)

      setTickets(tickets.filter(ticket => ticket._id !== id))
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete ticket.')
    }
  }

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">R</div>
          <div>
            <h2>ResolveDesk</h2>
            <span>Support Workspace</span>
          </div>
        </div>

        <div className="nav-label">WORKSPACE</div>

        <div className="nav-item active">
          <span>▦</span> Dashboard
        </div>

        <div className="nav-item">
          <span>▤</span> All Tickets
          <span className="nav-count">{tickets.length}</span>
        </div>

        <div className="nav-item">
          <span>◷</span> In Progress
        </div>

        <div className="nav-item">
          <span>✓</span> Resolved
        </div>

        <div className="sidebar-bottom">
          <div className="avatar">SN</div>
          <div>
            <strong>Shreya Neerati</strong>
            <span>Support Admin</span>
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace / Overview</span>
          </div>
          <div className="top-actions">
            <span className="online-dot"></span>
            <span>System Online</span>
            <div className="top-avatar">SN</div>
          </div>
        </header>

        <div className="content">
          <section className="welcome">
            <div>
              <span className="eyebrow">SUPPORT OPERATIONS</span>
              <h1>Dashboard Overview</h1>
              <p>Track customer issues and manage your support workflow.</p>
            </div>

            <button className="primary-btn" onClick={openCreateForm}>
              + Create Ticket
            </button>
          </section>

          {error && (
            <div className="error-message">
              {error}
              <button onClick={() => setError('')}>×</button>
            </div>
          )}

          <section className="stats">
            <div className="stat-card">
              <div className="stat-top">
                <span>Total Tickets</span>
                <div className="stat-icon blue">▤</div>
              </div>
              <h2>{tickets.length}</h2>
              <p>All customer requests</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Open Tickets</span>
                <div className="stat-icon orange">◷</div>
              </div>
              <h2>{openCount}</h2>
              <p>Awaiting action</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>In Progress</span>
                <div className="stat-icon purple">↻</div>
              </div>
              <h2>{progressCount}</h2>
              <p>Currently being handled</p>
            </div>

            <div className="stat-card">
              <div className="stat-top">
                <span>Resolved</span>
                <div className="stat-icon green">✓</div>
              </div>
              <h2>{resolvedCount}</h2>
              <p>Successfully completed</p>
            </div>
          </section>

          <section className="ticket-section">
            <div className="section-heading">
              <div>
                <h2>Recent Tickets</h2>
                <p>Manage and monitor customer support requests.</p>
              </div>
              <span className="ticket-total">{filteredTickets.length} tickets</span>
            </div>

            <div className="toolbar">
              <div className="search-box">
                <span>⌕</span>
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search tickets or customers..."
                />
              </div>

              <select value={filter} onChange={e => setFilter(e.target.value)}>
                <option value="All">All Statuses</option>
                <option value="Open">Open</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>
            </div>

            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>Ticket</th>
                    <th>Customer</th>
                    <th>Category</th>
                    <th>Priority</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredTickets.map(ticket => (
                    <tr key={ticket._id}>
                      <td>
                        <div className="ticket-info">
                          <strong>{ticket.title}</strong>
                          <span>
                            {ticket.ticketId || `TK-${String(ticket._id).slice(-6)}`}
                          </span>
                          {ticket.description && (
                            <span>{ticket.description}</span>
                          )}
                        </div>
                      </td>

                      <td>{ticket.customer}</td>
                      <td>{ticket.category}</td>

                      <td>
                        <span className={`priority ${ticket.priority.toLowerCase()}`}>
                          {ticket.priority}
                        </span>
                      </td>

                      <td>
                        <select
                          className={`status-select ${ticket.status.toLowerCase().replace(' ', '-')}`}
                          value={ticket.status}
                          onChange={e => updateStatus(ticket._id, e.target.value)}
                        >
                          <option>Open</option>
                          <option>In Progress</option>
                          <option>Resolved</option>
                        </select>
                      </td>

                      <td>
                        <button
                          className="cancel-btn"
                          onClick={() => openEditForm(ticket)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => deleteTicket(ticket._id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {loading && (
                <div className="empty-state">Loading tickets...</div>
              )}

              {!loading && filteredTickets.length === 0 && (
                <div className="empty-state">No tickets found.</div>
              )}
            </div>
          </section>

          <footer>© 2026 ResolveDesk · Support Management Platform</footer>
        </div>
      </main>

      {showForm && (
        <div className="modal-overlay">
          <form className="ticket-form" onSubmit={saveTicket}>
            <div className="modal-heading">
              <div>
                <h2>{editingTicket ? 'Edit Ticket' : 'Create New Ticket'}</h2>
                <p>
                  {editingTicket
                    ? 'Update the customer support request.'
                    : 'Add a customer support request.'}
                </p>
              </div>

              <button
                type="button"
                className="close-btn"
                onClick={() => {
                  setShowForm(false)
                  resetForm()
                }}
              >
                ×
              </button>
            </div>

            <label>Ticket Title</label>
            <input
              required
              maxLength={120}
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
              placeholder="Describe the issue"
            />

            <label>Issue Description</label>
            <textarea
              value={form.description}
              maxLength={1000}
              onChange={e => setForm({ ...form, description: e.target.value })}
              placeholder="Add details about the issue"
              rows={4}
            />

            <label>Customer Name</label>
            <input
              required
              maxLength={80}
              value={form.customer}
              onChange={e => setForm({ ...form, customer: e.target.value })}
              placeholder="Enter customer name"
            />

            <label>Category</label>
            <select
              value={form.category}
              onChange={e => setForm({ ...form, category: e.target.value })}
            >
              <option>Technical</option>
              <option>Billing</option>
              <option>Account</option>
              <option>General</option>
            </select>

            <label>Priority</label>
            <select
              value={form.priority}
              onChange={e => setForm({ ...form, priority: e.target.value })}
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
              <option>Urgent</option>
            </select>

            <label>Status</label>
            <select
              value={form.status}
              onChange={e => setForm({ ...form, status: e.target.value })}
            >
              <option>Open</option>
              <option>In Progress</option>
              <option>Resolved</option>
            </select>

            <div className="form-actions">
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setShowForm(false)
                  resetForm()
                }}
              >
                Cancel
              </button>

              <button type="submit" className="primary-btn" disabled={saving}>
                {saving
                  ? 'Saving...'
                  : editingTicket
                    ? 'Update Ticket'
                    : 'Create Ticket'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  )
}

export default App
