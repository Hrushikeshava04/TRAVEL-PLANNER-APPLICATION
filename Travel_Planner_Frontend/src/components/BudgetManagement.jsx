import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FiArrowLeft } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';


function BudgetManagement({ tripId, token }) {
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState({ estimated: 0, actual: 0, remaining: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate(); // Add this inside your component function


  // Form state
  const initialForm = {
    id: null,
    category: '',
    description: '',
    date: '',
    estimatedAmount: '',
    actualAmount: ''
  };
  const [form, setForm] = useState(initialForm);
  const [isEditing, setIsEditing] = useState(false);

  // Base API URL
  const API_BASE = 'http://localhost:7890/api/expenses';

  // Fetch expenses and summary
  const fetchExpenses = async () => {
    setLoading(true);
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const resExpenses = await axios.get(`${API_BASE}/${tripId}`, { headers });
      setExpenses(resExpenses.data);

      const resSummary = await axios.get(`${API_BASE}/${tripId}/summary`, { headers });
      setSummary(resSummary.data);

      setLoading(false);
    } catch (err) {
      setError('Failed to fetch expenses.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, [tripId]);

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  // Reset form
  const resetForm = () => {
    setForm(initialForm);
    setIsEditing(false);
  };

  // Add or update expense
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    const payload = {
      category: form.category,
      description: form.description,
      date: form.date,
      estimatedAmount: form.estimatedAmount ? parseFloat(form.estimatedAmount) : null,
      actualAmount: form.actualAmount ? parseFloat(form.actualAmount) : null
    };

    try {
      const headers = { Authorization: `Bearer ${token}` };

      if (isEditing) {
        // Update expense
        await axios.put(`${API_BASE}/${form.id}`, payload, { headers });
      } else {
        // Add new expense
        await axios.post(`${API_BASE}/${tripId}`, payload, { headers });
      }

      resetForm();
      fetchExpenses();
    } catch (err) {
      setError('Failed to save expense.');
    }
  };

  // Edit expense - populate form
  const handleEdit = (expense) => {
    setForm({
      id: expense.id,
      category: expense.category || '',
      description: expense.description || '',
      date: expense.date || '',
      estimatedAmount: expense.estimatedAmount ?? '',
      actualAmount: expense.actualAmount ?? ''
    });
    setIsEditing(true);
  };

  // Delete expense
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this expense?')) return;

    try {
      const headers = { Authorization: `Bearer ${token}` };
      await axios.delete(`${API_BASE}/${id}`, { headers });
      fetchExpenses();
    } catch (err) {
      setError('Failed to delete expense.');
    }
  };

  return (
    <div className="container my-4">

       {/* Stylish Back Button */}
    <div className="mb-4">
      <button
        onClick={() => navigate('/my-trips')}
        className="btn btn-outline-primary d-flex align-items-center gap-2 shadow-sm"
        style={{
          borderRadius: '30px',
          fontWeight: '600',
          fontSize: '1rem',
          padding: '0.5rem 1.5rem',
          transition: 'all 0.3s ease',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.backgroundColor = '#007bff';
          e.currentTarget.style.color = '#fff';
          e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,123,255,0.4)';
          e.currentTarget.style.transform = 'translateX(-4px)';
        }}
        onMouseLeave={e => {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.color = '#007bff';
          e.currentTarget.style.boxShadow = 'none';
          e.currentTarget.style.transform = 'none';
        }}
        aria-label="Back to My Trips"
        type="button"
      >
        <FiArrowLeft size={20} />
        Back to My Trips
      </button>
    </div> 
      
      <h2>Budget Management for Trip #{tripId}</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      {loading ? (
        <div>Loading expenses...</div>
      ) : (
        <>
          {/* Expense Form */}
          <form onSubmit={handleSubmit} className="mb-4">
            <div className="row g-3">
              <div className="col-md-3">
                <input
                  type="text"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Category (e.g. flight)"
                  required
                />
              </div>
              <div className="col-md-3">
                <input
                  type="text"
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Description"
                />
              </div>
              <div className="col-md-2">
                <input
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className="form-control"
                  required
                />
              </div>
              <div className="col-md-2">
                <input
                  type="number"
                  step="0.01"
                  name="estimatedAmount"
                  value={form.estimatedAmount}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Estimated Amount"
                  min="0"
                />
              </div>
              <div className="col-md-2">
                <input
                  type="number"
                  step="0.01"
                  name="actualAmount"
                  value={form.actualAmount}
                  onChange={handleChange}
                  className="form-control"
                  placeholder="Actual Amount"
                  min="0"
                />
              </div>
            </div>

            <div className="mt-3">
              <button type="submit" className="btn btn-primary me-2">
                {isEditing ? 'Update Expense' : 'Add Expense'}
              </button>
              {isEditing && (
                <button type="button" className="btn btn-secondary" onClick={resetForm}>
                  Cancel
                </button>
              )}
            </div>
          </form>

          {/* Expenses Table */}
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Category</th>
                <th>Description</th>
                <th>Date</th>
                <th>Estimated</th>
                <th>Actual</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {expenses.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center">No expenses recorded.</td>
                </tr>
              ) : (
                expenses.map((exp) => (
                  <tr key={exp.id}>
                    <td>{exp.category}</td>
                    <td>{exp.description}</td>
                    <td>{exp.date}</td>
                    <td>${exp.estimatedAmount?.toFixed(2) ?? '0.00'}</td>
                    <td>${exp.actualAmount?.toFixed(2) ?? '0.00'}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => handleEdit(exp)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(exp.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          {/* Summary Section */}
          <div className="mt-4 p-3 bg-light border rounded">
            <h5>Budget Summary</h5>
            <p><strong>Total Estimated:</strong> ${summary.estimated?.toFixed(2) ?? '0.00'}</p>
            <p><strong>Total Actual:</strong> ${summary.actual?.toFixed(2) ?? '0.00'}</p>
            <p><strong>Remaining Budget:</strong> ${summary.remaining?.toFixed(2) ?? '0.00'}</p>
          </div>
        </>
      )}
    </div>
  );
}

export default BudgetManagement;
