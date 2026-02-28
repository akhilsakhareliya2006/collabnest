import { useState, useEffect } from 'react';
import api from '../../services/api.js';
import MilestoneForm from './MilestoneForm.jsx';
import Loading from '../common/Loading.jsx';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext.jsx';

const MilestoneCard = ({ projectId }) => {
  const { user } = useAuth();
  const [milestones, setMilestones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingMilestone, setEditingMilestone] = useState(null);

  useEffect(() => {
    fetchMilestones();
  }, [projectId]);

  const fetchMilestones = async () => {
    try {
      const data = await api.get(`/milestones/projects/${projectId}/milestones`);
      setMilestones(data.milestones);
    } catch (error) {
      // Error handled by interceptor
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this milestone?')) return;

    try {
      await api.delete(`/milestones/${id}`);
      toast.success('Milestone deleted');
      fetchMilestones();
    } catch (error) {
      // Error handled by interceptor
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      await api.put(`/milestones/${id}`, { status });
      toast.success('Milestone updated');
      fetchMilestones();
    } catch (error) {
      // Error handled by interceptor
    }
  };

  if (loading) return <Loading />;

  return (
    <div className="card">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Milestones</h2>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          Add Milestone
        </button>
      </div>

      {showForm && (
        <MilestoneForm
          projectId={projectId}
          milestone={editingMilestone}
          onSuccess={() => {
            setShowForm(false);
            setEditingMilestone(null);
            fetchMilestones();
          }}
          onCancel={() => {
            setShowForm(false);
            setEditingMilestone(null);
          }}
        />
      )}

      <div className="space-y-4 mt-4">
        {milestones.length === 0 ? (
          <p className="text-gray-600 dark:text-gray-400 text-center py-4">
            No milestones yet
          </p>
        ) : (
          milestones.map((milestone) => (
            <div
              key={milestone._id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg p-4"
            >
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{milestone.title}</h3>
                  {milestone.description && (
                    <p className="text-gray-600 dark:text-gray-400 mt-1">
                      {milestone.description}
                    </p>
                  )}
                  <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
                    Due: {new Date(milestone.dueDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <select
                    value={milestone.status}
                    onChange={(e) => handleStatusChange(milestone._id, e.target.value)}
                    className="input-field text-sm"
                  >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                  <button
                    onClick={() => {
                      setEditingMilestone(milestone);
                      setShowForm(true);
                    }}
                    className="btn-secondary text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(milestone._id)}
                    className="btn-secondary text-sm bg-red-100 hover:bg-red-200 dark:bg-red-900 dark:hover:bg-red-800"
                  >
                    Delete
                  </button>
                </div>
              </div>
              {milestone.status === 'completed' && milestone.completedBy && (
                <p className="text-xs text-gray-500 mt-2">
                  Completed by {milestone.completedBy.name}
                </p>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MilestoneCard;

